
let Enemy_Level3Boss_Icicle = ((function () {

	let CEILING_Y_MIBI = 572 * 1024;

	let getEnemy = function (
			xMibi: number,
			yMibi: number,
			originalXMibi: number,
			bossHealthPercentage: number,
			bossJump1Finished: boolean,
			bossJump2Finished: boolean,
			bossJump3Finished: boolean,
			bossCrashedIntoWall: boolean,
			subMinionEnemyIds: number[],
			fallingFrameCounter: number | null,
			fallingStartValue: number | null,
			isHoming: boolean,
			homingShouldCheckForTilemapCollision: boolean,
			homingSpeedInMibipixelsPerFrame: number | null,
			homingAngleScaled: number | null,
			hasExploded: boolean,
			screenWipeCountdown: number | null,
			bossEnemyId: number,
			enemyId: number): IEnemy & Level3BossMinionEnemy {

		let getSnapshot = function () {
			return getEnemy(
				xMibi,
				yMibi,
				originalXMibi,
				bossHealthPercentage,
				bossJump1Finished,
				bossJump2Finished,
				bossJump3Finished,
				bossCrashedIntoWall,
				[...subMinionEnemyIds],
				fallingFrameCounter,
				fallingStartValue,
				isHoming,
				homingShouldCheckForTilemapCollision,
				homingSpeedInMibipixelsPerFrame,
				homingAngleScaled,
				hasExploded,
				screenWipeCountdown,
				bossEnemyId,
				enemyId);
		};

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, playerState, soundOutput, difficulty, tilemap }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			if (fallingStartValue === null)
				fallingStartValue = 15 + rng.nextInt(30);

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

				if (hasExploded && screenWipeCountdown === null) {
					hasExploded = false;
					xMibi = originalXMibi;
					yMibi = 600 * 1024;
					fallingFrameCounter = null;
					fallingStartValue = 15 + rng.nextInt(30);

					if (difficulty === Difficulty.Hard && bossHealthPercentage <= 50) {
						isHoming = true;
						homingAngleScaled = null;
						homingSpeedInMibipixelsPerFrame = null;
						homingShouldCheckForTilemapCollision = false;
					}
				}
			}

			if (fallingFrameCounter === null && !hasExploded) {
				if (yMibi > CEILING_Y_MIBI) {
					yMibi -= 400;
					if (yMibi < CEILING_Y_MIBI) {
						yMibi = CEILING_Y_MIBI;
					}
				}
			}

			if (!hasExploded && screenWipeCountdown === null && yMibi === CEILING_Y_MIBI && fallingFrameCounter === null) {

				let percentageAdjustment: number;

				if (bossHealthPercentage >= 80)
					percentageAdjustment = 0;
				else if (bossHealthPercentage > 50)
					percentageAdjustment = (80 - bossHealthPercentage) * 3 + 10;
				else
					percentageAdjustment = 100;

				if (difficulty === Difficulty.Normal)
					percentageAdjustment = percentageAdjustment >> 1;
				if (difficulty === Difficulty.Easy)
					percentageAdjustment = 0;

				if (bossJump1Finished) {
					bossJump1Finished = false;

					if (!hasExploded && rng.nextInt(100) < Math.floor(33 * percentageAdjustment / 100))
						fallingFrameCounter = 0;
				}

				if (bossJump2Finished) {
					bossJump2Finished = false;

					if (!hasExploded && rng.nextInt(100) < Math.floor(50 * percentageAdjustment / 100))
						fallingFrameCounter = 0;
				}

				if (bossJump3Finished) {
					bossJump3Finished = false;

					if (!hasExploded && rng.nextInt(100) < Math.floor(90 * percentageAdjustment / 100))
						fallingFrameCounter = 0;
				}
			} else {
				bossJump1Finished = false;
				bossJump2Finished = false;
				bossJump3Finished = false;
			}

			let shouldExplode = false;

			if (fallingFrameCounter !== null && !hasExploded) {
				fallingFrameCounter++;

				if (fallingFrameCounter > fallingStartValue) {

					if (isHoming) {
						if (homingAngleScaled === null)
							homingAngleScaled = 270 * 128;
						if (homingSpeedInMibipixelsPerFrame === null)
							homingSpeedInMibipixelsPerFrame = 0;

						if (homingSpeedInMibipixelsPerFrame < 5000)
							homingSpeedInMibipixelsPerFrame += 100;

						let angleToPlayer = DTMath.arcTangentScaledSafe(playerState.xMibi - xMibi, playerState.yMibi - yMibi);

						homingAngleScaled = DTMath.normalizeDegreesScaled(homingAngleScaled);
						angleToPlayer = DTMath.normalizeDegreesScaled(angleToPlayer);

						let angleDifferenceClockwise: number;

						if (homingAngleScaled >= angleToPlayer)
							angleDifferenceClockwise = homingAngleScaled - angleToPlayer;
						else
							angleDifferenceClockwise = homingAngleScaled - angleToPlayer + 360 * 128;

						let angleDifferenceCounterclockwise: number;

						if (angleToPlayer >= homingAngleScaled)
							angleDifferenceCounterclockwise = angleToPlayer - homingAngleScaled;
						else
							angleDifferenceCounterclockwise = angleToPlayer - homingAngleScaled + 360 * 128;

						if (angleDifferenceClockwise > angleDifferenceCounterclockwise)
							homingAngleScaled = DTMath.normalizeDegreesScaled(homingAngleScaled + 128);
						else
							homingAngleScaled = DTMath.normalizeDegreesScaled(homingAngleScaled - 128);

						let proposedXMibi = xMibi + ((homingSpeedInMibipixelsPerFrame * DTMath.cosineScaled(homingAngleScaled)) >> 10);
						let proposedYMibi = yMibi + ((homingSpeedInMibipixelsPerFrame * DTMath.sineScaled(homingAngleScaled)) >> 10);

						if (tilemap.isSolid(proposedXMibi, proposedYMibi) && homingShouldCheckForTilemapCollision) {
							shouldExplode = true;
						} else {
							xMibi = proposedXMibi;
							yMibi = proposedYMibi;
						}

						if (!tilemap.isSolid(xMibi, yMibi))
							homingShouldCheckForTilemapCollision = true;

						if (Math.abs(playerState.xMibi - xMibi) + Math.abs(playerState.yMibi - yMibi) < 1024 * 50) {
							if (rng.nextInt(100) > 40)
								shouldExplode = true;
						}

						if (angleDifferenceClockwise > 90 * 128 && angleDifferenceCounterclockwise > 90 * 128)
							shouldExplode = true;

					} else {
						let speed = (fallingFrameCounter - fallingStartValue) * 100;
						yMibi -= speed;

						if (tilemap.isSolid(xMibi, yMibi)) {
							shouldExplode = true;
							while (tilemap.isSolid(xMibi, yMibi)) 
								yMibi += 1024;
						}
					}
				}
			}

			let enemies = [thisObj];

			if (shouldExplode) {
				hasExploded = true;

				enemies.push(Enemy_Background_ExplodeI.getEnemy({
					xMibi: xMibi,
					yMibi: yMibi,
					displayAngleScaled: isHoming && homingAngleScaled !== null ? -homingAngleScaled : 0,
					scalingFactorScaled: 128 * 3,
					renderOnTop: false,
					gameImage: isHoming ? GameImage.ExplodeIGreen : GameImage.ExplodeI,
					enemyId: nextEnemyId++
				}));

				if (screenWipeCountdown === null) {
					for (let i = rng.nextInt(40); i < 360; i += 40) {

						let subMinionEnemy = Enemy_Level3Boss_Iceball.getEnemy({
							xMibi: xMibi,
							yMibi: yMibi,
							speedInMibipixelsPerFrame: 1024,
							angleScaled: i * 128,
							gameImage: isHoming ? GameImage.IceballGreen : GameImage.IceballBlue,
							enemyId: nextEnemyId++
						});

						enemies.push(subMinionEnemy);
						subMinionEnemyIds.push(subMinionEnemy.getLevel3BossSubMinionEnemyId());
					}
				}
			}

			if (screenWipeCountdown !== null) {
				screenWipeCountdown--;

				if (screenWipeCountdown <= 0) {
					if (hasExploded)
						return {
							enemies: [],
							nextEnemyId: nextEnemyId,
							newRngSeed: rngSeed
						};

					let poof = Enemy_Background_Poof.getEnemy({
						xMibi: xMibi,
						yMibi: yMibi >= CEILING_Y_MIBI ? (yMibi - 1024 * 5) : yMibi,
						scalingFactorScaled: 3 * 128,
						enemyId: nextEnemyId++
					});
					return {
						enemies: [poof],
						nextEnemyId: nextEnemyId,
						newRngSeed: rngSeed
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
			if (hasExploded)
				return null;

			if (fallingFrameCounter !== null && fallingStartValue !== null && fallingFrameCounter > fallingStartValue) {
				if (isHoming)
					return [{
						xMibi: xMibi - 3 * 3 * 1024,
						yMibi: yMibi - 3 * 3 * 1024,
						widthMibi: 6 * 3 * 1024,
						heightMibi: 6 * 3 * 1024
					}];

				return [{
					xMibi: xMibi - 3 * 3 * 1024,
					yMibi: yMibi - 6 * 3 * 1024,
					widthMibi: 6 * 3 * 1024,
					heightMibi: 12 * 3 * 1024
				}];
			} else {
				return [{
					xMibi: xMibi - 2 * 3 * 1024,
					yMibi: yMibi - 10 * 3 * 1024,
					widthMibi: 4 * 3 * 1024,
					heightMibi: 20 * 3 * 1024
				}];
			}
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		let render = function (displayOutput: IDisplayOutput) {

			if (!hasExploded) {

				let xMibiAdjustment = 0;

				if (fallingFrameCounter !== null && fallingStartValue !== null && yMibi === CEILING_Y_MIBI && fallingFrameCounter <= fallingStartValue) {
					xMibiAdjustment = 4 * DTMath.sineScaled(fallingFrameCounter * 128 * 30);
				}

				displayOutput.drawImageRotatedClockwise(
					isHoming ? GameImage.IcicleGreen : GameImage.Icicle,
					0,
					0,
					10,
					16,
					((xMibi + xMibiAdjustment) >> 10) - 5 * 3,
					(yMibi >> 10) - 8 * 3,
					isHoming && fallingFrameCounter !== null && fallingStartValue !== null && (fallingFrameCounter > fallingStartValue) ? (-90 * 128 - homingAngleScaled!) : 0,
					128 * 3);
			}
		};

		let notifyBossHealthPercentage = function (healthPercentage: number): void {
			bossHealthPercentage = healthPercentage;
		};

		let notifyBossCrashIntoWall = function (): void {
			bossCrashedIntoWall = true;
		};

		let notifyBossJump1Finished = function () {
			bossJump1Finished = true;
		};

		let notifyBossJump2Finished = function () {
			bossJump2Finished = true;
		};

		let notifyBossJump3Finished = function () {
			bossJump3Finished = true;
		};

		return {
			getLevel3BossMinionEnemyId: function () { return enemyId; },
			notifyBossHealthPercentage,
			notifyBossJump1Finished,
			notifyBossJump2Finished,
			notifyBossJump3Finished,
			notifyBossCrashIntoWall,
			getSnapshot,
			isBullet: false,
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
					bossEnemyId,
					enemyId
				}: {
					xMibi: number,
					bossEnemyId: number,
					enemyId: number
				}): IEnemy & Level3BossMinionEnemy {

			return getEnemy(
				xMibi,
				600 * 1024,
				xMibi,
				100,
				false,
				false,
				false,
				false,
				[],
				null,
				null,
				false,
				false,
				null,
				null,
				false,
				null,
				bossEnemyId,
				enemyId);
		}
	};
})());
