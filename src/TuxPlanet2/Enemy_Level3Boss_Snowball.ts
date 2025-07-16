
let Enemy_Level3Boss_Snowball = ((function () {

	let getEnemy = function (
			xMibi: number,
			yMibi: number,
			isFacingRight: boolean,
			ySpeedInMibipixelsPerFrame: number,
			bossHealthPercentage: number | null,
			bossCrashedIntoWall: boolean,
			subMinionEnemyIds: number[],
			hp: number,
			frameCounter: number,
			screenWipeCountdown: number | null,
			bossEnemyId: number,
			enemyId: number): IEnemy & Level3BossMinionEnemy {

		let getSnapshot = function () {
			return getEnemy(
				xMibi,
				yMibi,
				isFacingRight,
				ySpeedInMibipixelsPerFrame,
				bossHealthPercentage,
				bossCrashedIntoWall,
				[...subMinionEnemyIds],
				hp,
				frameCounter,
				screenWipeCountdown,
				bossEnemyId,
				enemyId);
		};

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, playerState, difficulty, soundOutput, tilemap }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			frameCounter++;

			if (screenWipeCountdown !== null) 
				screenWipeCountdown--;
			
			if (hp <= 0 || screenWipeCountdown !== null && screenWipeCountdown <= 0) {
				let explode = Enemy_Background_Explode.getEnemy({
					xMibi: xMibi,
					yMibi: yMibi,
					displayAngleScaled: rng.nextInt(4) * (90 * 128),
					scalingFactorScaled: 128 * 3,
					renderOnTop: false,
					enemyId: nextEnemyId++
				});
				return {
					enemies: [explode],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};
			}

			let movementSpeed = 3500;

			if (isFacingRight) {
				let testX = xMibi + movementSpeed + 1024 * 7 * 3;
				let testY1 = yMibi + 1024 * 8 * 3;
				let testY2 = yMibi - 1024 * 5 * 3;

				if (tilemap.isSolid(testX, testY1) || tilemap.isSolid(testX, testY2)) {
					isFacingRight = false;
				} else {
					xMibi += movementSpeed;
				}
			} else {
				let testX = xMibi - movementSpeed - 1024 * 7 * 3;
				let testY1 = yMibi + 1024 * 8 * 3;
				let testY2 = yMibi - 1024 * 5 * 3;

				if (tilemap.isSolid(testX, testY1) || tilemap.isSolid(testX, testY2)) {
					isFacingRight = true;
				} else {
					xMibi -= movementSpeed;
				}
			}

			let shouldAttack = false;

			yMibi += ySpeedInMibipixelsPerFrame;

			while (true) {
				if (tilemap.isSolid(xMibi - 1024 * 7 * 3, yMibi - 1024 * 8 * 3) || tilemap.isSolid(xMibi + 1024 * 7 * 3, yMibi - 1024 * 8 * 3)) {
					ySpeedInMibipixelsPerFrame = 8000;
					yMibi += 1024;
					shouldAttack = true;
				} else {
					break;
				}
			}

			ySpeedInMibipixelsPerFrame -= 180;

			let enemies = [thisObj];

			if (shouldAttack && screenWipeCountdown === null && bossHealthPercentage !== null) {

				soundOutput.playSound(GameSound.EnemyShoot, 100);

				let numBullets: number;

				switch (difficulty) {
					case Difficulty.Easy:
						if (bossHealthPercentage >= 75)
							numBullets = 7;
						else if (bossHealthPercentage >= 50)
							numBullets = 8;
						else
							numBullets = 9;
						break;
					case Difficulty.Normal:
						if (bossHealthPercentage >= 75)
							numBullets = 8;
						else if (bossHealthPercentage >= 50)
							numBullets = 9;
						else
							numBullets = 10;
						break;
					case Difficulty.Hard:
						if (bossHealthPercentage >= 83)
							numBullets = 12;
						else if (bossHealthPercentage >= 67)
							numBullets = 13;
						else
							numBullets = 14;
						break;
				}

				let increment = Math.floor(360 * 128 / numBullets);
				let initialAngleScaled = rng.nextInt(increment);

				for (let i = 0; i < numBullets; i++) {

					let subMinionEnemy = Enemy_Level3Boss_Iceball.getEnemy({
						xMibi: xMibi,
						yMibi: yMibi,
						speedInMibipixelsPerFrame: 3000,
						angleScaled: initialAngleScaled + i * increment,
						gameImage: GameImage.Iceball,
						enemyId: nextEnemyId++
					});

					enemies.push(subMinionEnemy);
					subMinionEnemyIds.push(subMinionEnemy.getLevel3BossSubMinionEnemyId());

					if (difficulty === Difficulty.Hard && bossHealthPercentage <= 50) {
						subMinionEnemy = Enemy_Level3Boss_Iceball.getEnemy({
							xMibi: xMibi,
							yMibi: yMibi,
							speedInMibipixelsPerFrame: 5000,
							angleScaled: initialAngleScaled + i * increment,
							gameImage: GameImage.Iceball,
							enemyId: nextEnemyId++
						});

						enemies.push(subMinionEnemy);
						subMinionEnemyIds.push(subMinionEnemy.getLevel3BossSubMinionEnemyId());
					}
				}
			}

			if (bossCrashedIntoWall) {
				bossCrashedIntoWall = false;

				for (let subMinionEnemyId of subMinionEnemyIds) {
					let subMinionEnemy: IEnemy | undefined = enemyMapping[subMinionEnemyId];
					if (subMinionEnemy) {
						let subMinionEnemyAsSubMinionEnemy = subMinionEnemy as IEnemy & Level3BossSubMinionEnemy;
						subMinionEnemyAsSubMinionEnemy.notifyBossCrashIntoWall();
					}
				}

				subMinionEnemyIds = [];
			}

			return {
				enemies: enemies,
				nextEnemyId: nextEnemyId,
				newRngSeed: rng.getSeed()
			};
		};

		let getHitboxes = function () {
			return [{
				xMibi: xMibi - 3 * 7 * 1024,
				yMibi: yMibi - 3 * 7 * 1024,
				widthMibi: 3 * 14 * 1024,
				heightMibi: 3 * 14 * 1024
			}];
		};

		let getDamageboxes = function () {
			return [{
				xMibi: xMibi - 3 * 8 * 1024,
				yMibi: yMibi - 3 * 8 * 1024,
				widthMibi: 3 * 16 * 1024,
				heightMibi: 3 * 16 * 1024
			}];
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		let render = function (displayOutput: IDisplayOutput) {
			let spriteNum = Math.floor(frameCounter / 16) % 8;

			displayOutput.drawImageRotatedClockwise(
				isFacingRight ? GameImage.BouncySnow : GameImage.BouncySnow_Mirrored,
				spriteNum * 16,
				0,
				16,
				16,
				(xMibi >> 10) - 3 * 8,
				(yMibi >> 10) - 3 * 8,
				0,
				128 * 3);
		};

		let notifyBossHealthPercentage = function (healthPercentage: number) {
			if (bossHealthPercentage === null)
				bossHealthPercentage = healthPercentage;
		};

		let notifyBossCrashIntoWall = function (): void {
			bossCrashedIntoWall = true;
		};

		let onCollideWithPlayerBullet = function (): boolean {
			hp--;
			return true;
		};

		return {
			getLevel3BossMinionEnemyId: function () { return enemyId; },
			notifyBossHealthPercentage,
			notifyBossJump1Finished: function () { },
			notifyBossJump2Finished: function () { },
			notifyBossJump3Finished: function () { },
			notifyBossCrashIntoWall,
			getSnapshot,
			isBullet: false,
			isBackground: false,
			processFrame,
			getHitboxes,
			getDamageboxes,
			onCollideWithPlayer: function () { return true; },
			onCollideWithPlayerBullet,
			onScreenWipe,
			render,
			enemyId
		};
	};

	return {
		getEnemy: function ({
					xMibi,
					yMibi,
					isFacingRight,
					ySpeedInMibipixelsPerFrame,
					bossEnemyId,
					difficulty,
					enemyId
				}: {
					xMibi: number,
					yMibi: number,
					isFacingRight: boolean,
					ySpeedInMibipixelsPerFrame: number,
					bossEnemyId: number,
					difficulty: Difficulty,
					enemyId: number
				}): IEnemy & Level3BossMinionEnemy {

			let hp: number;

			switch (difficulty) {
				case Difficulty.Easy:
					hp = 36;
					break;
				case Difficulty.Normal:
					hp = 46;
					break;
				case Difficulty.Hard:
					hp = 50;
					break;
			}

			return getEnemy(
				xMibi,
				yMibi,
				isFacingRight,
				ySpeedInMibipixelsPerFrame,
				null,
				false,
				[],
				hp,
				0,
				null,
				bossEnemyId,
				enemyId);
		}
	};
})());
