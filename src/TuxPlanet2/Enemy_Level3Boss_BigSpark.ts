
let Enemy_Level3Boss_BigSpark = ((function () {

	let getEnemy = function (
			xMibi: number,
			yMibi: number,
			isFacingRight: boolean,
			bossHealthPercentage: number | null,
			attackCooldown: number | null,
			sparks: { xMibi: number, yMibi: number, frameCounter: number }[],
			bossEnemyId: number,
			screenWipeCountdown: number | null,
			enemyId: number): IEnemy & Level3BossMinionEnemy {

		let getSnapshot = function () {
			let sparksSnapshot = sparks.map(spark => ({ xMibi: spark.xMibi, yMibi: spark.yMibi, frameCounter: spark.frameCounter }));

			return getEnemy(xMibi, yMibi, isFacingRight, bossHealthPercentage, attackCooldown, sparksSnapshot, bossEnemyId, screenWipeCountdown, enemyId);
		};

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, difficulty, playerState, soundOutput, tilemap }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			let enemies = [thisObj];

			let isSolid = tilemap.isSolid(xMibi, yMibi);

			if (isSolid && sparks.length === 0) {
				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};
			}

			if (!isSolid) {
				if (isFacingRight) {
					xMibi += 3072;
				} else {
					xMibi -= 3072;
				}
			}

			if (attackCooldown === null)
				attackCooldown = 0;

			attackCooldown--;

			if (attackCooldown <= 0) {
				attackCooldown = 20;

				if (screenWipeCountdown === null && !isSolid) {
					sparks.push({ xMibi: xMibi, yMibi: yMibi, frameCounter: 0 });
				}
			}

			let newSparks: { xMibi: number, yMibi: number, frameCounter: number }[] = [];
			for (let spark of sparks) {
				spark.frameCounter++;

				if (spark.frameCounter === 8 && bossHealthPercentage !== null && screenWipeCountdown === null) {

					let numProjectiles: number;

					switch (difficulty) {
						case Difficulty.Easy:
							if (bossHealthPercentage >= 50)
								numProjectiles = 2;
							else
								numProjectiles = 3;
							break;
						case Difficulty.Normal:
							if (bossHealthPercentage >= 50)
								numProjectiles = 2;
							else
								numProjectiles = 3;
							break;
						case Difficulty.Hard:
							if (bossHealthPercentage >= 83)
								numProjectiles = 2;
							else if (bossHealthPercentage >= 67)
								numProjectiles = 3;
							else if (bossHealthPercentage >= 50)
								numProjectiles = 4;
							else
								numProjectiles = 5;
							break;
					}

					for (let i = 0; i < numProjectiles; i++) {
						enemies.push(Enemy_Bullet_Coin.getEnemy({
							xMibi: spark.xMibi,
							yMibi: spark.yMibi + 1024 * 30,
							speedInMibipixelsPerFrame: 6500 + rng.nextInt(2500),
							angleScaled: isFacingRight ? (90 * 128 - rng.nextInt(10 * 128)) : (90 * 128 + rng.nextInt(10 * 128)),
							enemyId: nextEnemyId++
						}));
					}
				}

				if (spark.frameCounter < 48) {
					newSparks.push(spark);
				}
			}
			sparks = newSparks;

			if (screenWipeCountdown !== null) {
				screenWipeCountdown--;

				if (screenWipeCountdown <= 0) {
					let poofEnemies: IEnemy[] = [];

					for (let spark of sparks) {
						poofEnemies.push(Enemy_Background_Poof.getEnemy({ xMibi: spark.xMibi, yMibi: spark.yMibi, scalingFactorScaled: 3 * 128, enemyId: nextEnemyId++ }));
					}

					return {
						enemies: poofEnemies,
						nextEnemyId: nextEnemyId,
						newRngSeed: rng.getSeed()
					};
				}
			}

			return {
				enemies: enemies,
				nextEnemyId: nextEnemyId,
				newRngSeed: rng.getSeed()
			};
		};

		let getHitboxes = function () {

			let hitboxes: Hitbox[] = [];

			for (let spark of sparks) {
				hitboxes.push({
					xMibi: spark.xMibi - 1024 * 3 * 5,
					yMibi: spark.yMibi - 1024 * 3 * 20,
					widthMibi: 1024 * 3 * 10,
					heightMibi: 1024 * 3 * 40
				});
			}

			return hitboxes;
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		let render = function (displayOutput: IDisplayOutput) {
			
			for (let spark of sparks) {
				let spriteNum = Math.floor(spark.frameCounter / 8);

				if (spriteNum > 5)
					spriteNum = 5;

				displayOutput.drawImageRotatedClockwise(
					isFacingRight ? GameImage.HitYellow : GameImage.HitYellow_Mirrored,
					spriteNum * 55,
					0,
					55,
					68,
					(spark.xMibi >> 10) - 3 * 27,
					(spark.yMibi >> 10) - 3 * 34,
					0,
					3 * 128);
			}
		};

		let notifyBossHealthPercentage = function (healthPercentage: number): void {
			if (bossHealthPercentage === null)
				bossHealthPercentage = healthPercentage;
		};

		return {
			getLevel3BossMinionEnemyId: function () { return enemyId; },
			notifyBossHealthPercentage,
			notifyBossJump1Finished: function () { },
			notifyBossJump2Finished: function () { },
			notifyBossJump3Finished: function () { },
			notifyBossCrashIntoWall: function () { },
			getSnapshot,
			isBullet: true,
			isBackground: false,
			processFrame,
			getHitboxes,
			getDamageboxes: function () { return null; },
			onCollideWithPlayer: function () { return true; },
			onCollideWithPlayerBullet: function () { return false; },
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
					bossEnemyId,
					enemyId
				}: {
					xMibi: number,
					yMibi: number,
					isFacingRight: boolean,
					bossEnemyId: number,
					enemyId: number
				}): IEnemy & Level3BossMinionEnemy {

			return getEnemy(xMibi, yMibi, isFacingRight, null, null, [], bossEnemyId, null, enemyId);
		}
	};
})());
