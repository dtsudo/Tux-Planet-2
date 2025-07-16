
let Enemy_Level3Boss_OrbiterSpike = ((function () {

	let getEnemy = function (
			xMibi: number | null,
			yMibi: number | null,
			bossHealthPercentage: number,
			angleScaled: number,
			isRotatingClockwise: boolean,
			attackCooldown: number | null,
			attackAngleScaled1: number | null,
			attackAngleScaled2: number | null,
			subMinionEnemyIds: number[],
			bossEnemyId: number,
			bossCrashedIntoWall: boolean,
			screenWipeCountdown: number | null,
			enemyId: number): IEnemy & Level3BossMinionEnemy {

		let getSnapshot = function () {
			return getEnemy(xMibi, yMibi, bossHealthPercentage, angleScaled, isRotatingClockwise, attackCooldown, attackAngleScaled1, attackAngleScaled2, [...subMinionEnemyIds], bossEnemyId, bossCrashedIntoWall, screenWipeCountdown, enemyId);
		};

		let getAttackCooldown = function (difficulty: Difficulty, bossHealthPercentage: number): number {
			switch (difficulty) {
				case Difficulty.Easy:
					return Math.max(bossHealthPercentage + 10, 60);
				case Difficulty.Normal:
					return Math.max(bossHealthPercentage + 10, 60);
				case Difficulty.Hard:
					return Math.max(bossHealthPercentage, 50);
			}
		};

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, difficulty, playerState, soundOutput, tilemap }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			if (isRotatingClockwise) {
				angleScaled -= 128;
				if (angleScaled < 0) {
					angleScaled += 360 * 128;
				}
			} else {
				angleScaled += 128;
				if (angleScaled >= 360 * 128) {
					angleScaled -= 360 * 128;
				}
			}

			let bossEnemyAsIEnemy: IEnemy = enemyMapping[bossEnemyId];
			let bossEnemy = bossEnemyAsIEnemy as IEnemy & Level3BossEnemy;

			xMibi = bossEnemy.getXMibi() + 120 * DTMath.cosineScaled(angleScaled);
			yMibi = bossEnemy.getYMibi() + 120 * DTMath.sineScaled(angleScaled);

			let enemies = [thisObj];

			if (bossEnemy.hasStartedBossFight() && screenWipeCountdown === null) {
				if (attackCooldown === null)
					attackCooldown = rng.nextInt(getAttackCooldown(difficulty, bossHealthPercentage));

				if (attackAngleScaled1 === null)
					attackAngleScaled1 = rng.nextInt(360 * 128);

				if (attackAngleScaled2 === null)
					attackAngleScaled2 = rng.nextInt(360 * 128);

				attackCooldown--;

				attackAngleScaled1 += 256;
				if (attackAngleScaled1 >= 360 * 128)
					attackAngleScaled1 -= 360 * 128;

				attackAngleScaled2 -= 256;
				if (attackAngleScaled2 < 0)
					attackAngleScaled2 += 360 * 128;

				if (attackCooldown <= 0) {
					attackCooldown = getAttackCooldown(difficulty, bossHealthPercentage);

					let subMinionEnemy = Enemy_Level3Boss_OrbiterSpikeProjectile.getEnemy({
						xMibi: xMibi,
						yMibi: yMibi,
						speedInMibipixelsPerFrame: 2048,
						angleScaled: attackAngleScaled1,
						enemyId: nextEnemyId++
					});

					enemies.push(subMinionEnemy);
					subMinionEnemyIds.push(subMinionEnemy.getLevel3BossSubMinionEnemyId());

					subMinionEnemy = Enemy_Level3Boss_OrbiterSpikeProjectile.getEnemy({
						xMibi: xMibi,
						yMibi: yMibi,
						speedInMibipixelsPerFrame: 2048,
						angleScaled: attackAngleScaled2,
						enemyId: nextEnemyId++
					});

					enemies.push(subMinionEnemy);
					subMinionEnemyIds.push(subMinionEnemy.getLevel3BossSubMinionEnemyId());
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

			if (screenWipeCountdown !== null) {
				screenWipeCountdown--;

				if (screenWipeCountdown <= 0) {
					let poof = Enemy_Background_Poof.getEnemy({ xMibi: xMibi, yMibi: yMibi, scalingFactorScaled: 3 * 128, isInFrontOfForeground: true, enemyId: nextEnemyId++ });
					return {
						enemies: [poof],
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

			if (xMibi === null || yMibi === null)
				return null;

			return [{
				xMibi: xMibi - 1024 * 3 * 5,
				yMibi: yMibi - 1024 * 3 * 5,
				widthMibi: 1024 * 3 * 10,
				heightMibi: 1024 * 3 * 10
			}];
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		let render = function (displayOutput: IDisplayOutput) {

			if (xMibi === null || yMibi === null)
				return;

			displayOutput.drawImageRotatedClockwise(
				GameImage.Spikes,
				0,
				0,
				16,
				16,
				(xMibi >> 10) - 3 * 8,
				(yMibi >> 10) - 3 * 8,
				0,
				128 * 3);
		};

		let notifyBossHealthPercentage = function (healthPercentage: number): void {
			bossHealthPercentage = healthPercentage;
		};

		let notifyBossCrashIntoWall = function (): void {
			bossCrashedIntoWall = true;
		};

		return {
			getLevel3BossMinionEnemyId: function () { return enemyId; },
			notifyBossHealthPercentage,
			notifyBossJump1Finished: function () { },
			notifyBossJump2Finished: function () { },
			notifyBossJump3Finished: function () { },
			notifyBossCrashIntoWall,
			getSnapshot,
			isBullet: true,
			isInFrontOfForeground: true,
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
					angleScaled,
					isRotatingClockwise,
					bossEnemyId,
					enemyId
				}: {
					angleScaled: number,
					isRotatingClockwise: boolean,
					bossEnemyId: number,
					enemyId: number
				}): IEnemy & Level3BossMinionEnemy {

			angleScaled = DTMath.normalizeDegreesScaled(angleScaled);

			return getEnemy(null, null, 100, angleScaled, isRotatingClockwise, null, null, null, [], bossEnemyId, false, null, enemyId);
		}
	};
})());
