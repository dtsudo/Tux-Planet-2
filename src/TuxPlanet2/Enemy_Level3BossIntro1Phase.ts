
let Enemy_Level3BossIntro1Phase = ((function () {

	let getBossPhase = function (
			xMibi: number,
			yMibi: number,
			endXMibi: number,
			hasSpawnedOrbiterSpikes: boolean,
			frameCounter: number): Level3BossPhase {

		let getSnapshot = function (): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, endXMibi, hasSpawnedOrbiterSpikes, frameCounter);
		};

		let processFrame = function ({ bossEnemyId, thisPhaseObj, rngSeed, nextEnemyId, difficulty, playerState, tilemap, soundOutput }: {
					bossEnemyId: number,
					thisPhaseObj: Level3BossPhase,
					rngSeed: number,
					nextEnemyId: number,
					difficulty: Difficulty,
					playerState: PlayerState,
					tilemap: Tilemap,
					soundOutput: ISoundOutput
				}) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			frameCounter++;

			let newBossMinionEnemies: (IEnemy & Level3BossMinionEnemy)[] = [];

			if (!hasSpawnedOrbiterSpikes) {
				hasSpawnedOrbiterSpikes = true;

				let orbiter1EnemyId = nextEnemyId++;
				let orbiter2EnemyId = nextEnemyId++;
				let orbiter3EnemyId = nextEnemyId++;

				let angleScaled = rng.nextInt(360 * 128);
				let isRotatingClockwise = rng.nextBool();

				newBossMinionEnemies.push(Enemy_Level3Boss_OrbiterSpike.getEnemy({
					angleScaled: angleScaled,
					isRotatingClockwise: isRotatingClockwise,
					bossEnemyId: bossEnemyId,
					enemyId: orbiter1EnemyId
				}));
				newBossMinionEnemies.push(Enemy_Level3Boss_OrbiterSpike.getEnemy({
					angleScaled: angleScaled + 120 * 128,
					isRotatingClockwise: isRotatingClockwise,
					bossEnemyId: bossEnemyId,
					enemyId: orbiter2EnemyId
				}));
				newBossMinionEnemies.push(Enemy_Level3Boss_OrbiterSpike.getEnemy({
					angleScaled: angleScaled + 240 * 128,
					isRotatingClockwise: isRotatingClockwise,
					bossEnemyId: bossEnemyId,
					enemyId: orbiter3EnemyId
				}));
			}

			if (xMibi <= endXMibi) {
				return {
					newBossPhase: Enemy_Level3BossIntro2Phase.getBossPhase({ xMibi: xMibi, yMibi: yMibi }),
					newBossMinionEnemies: newBossMinionEnemies,
					newNonMinionEnemies: [],
					newRngSeed: rng.getSeed(),
					nextEnemyId: nextEnemyId,
					hasBossJump1Finished: false,
					hasBossJump2Finished: false,
					hasBossJump3Finished: false,
					hasBossCrashedIntoWall: false,
					shouldCreateAutoSavestate: false
				};
			}

			xMibi -= 768;

			return {
				newBossPhase: thisPhaseObj,
				newBossMinionEnemies: newBossMinionEnemies,
				newNonMinionEnemies: [],
				newRngSeed: rng.getSeed(),
				nextEnemyId: nextEnemyId,
				hasBossJump1Finished: false,
				hasBossJump2Finished: false,
				hasBossJump3Finished: false,
				hasBossCrashedIntoWall: false,
				shouldCreateAutoSavestate: false
			};
		};

		let render = function (displayOutput: IDisplayOutput): void {
			let spriteNum = Math.floor(frameCounter / 20) % 8;

			displayOutput.drawImageRotatedClockwise(
				GameImage.Yeti_Mirrored,
				spriteNum * 64,
				64,
				64,
				64,
				(xMibi >> 10) - 32 * 3,
				(yMibi >> 10) - 32 * 3,
				0,
				3 * 128);
		};

		return {
			getSnapshot,
			getXMibi: function () { return xMibi; },
			getYMibi: function () { return yMibi; },
			hasStartedBossFight: function () { return false; },
			hasFinishedBossFight: function () { return false; },
			processFrame,
			render,
			getHitboxes: function () { return null; },
			getDamageboxes: function () { return null; }
		};
	};

	return {
		getBossPhase: function (): Level3BossPhase {
			return getBossPhase(
				1024 * (GlobalConstants.WINDOW_WIDTH + 340 + 32 * 3),
				1024 * 16 * 3 * 2 + 32 * 1024 * 3,
				1024 * (GlobalConstants.WINDOW_WIDTH + 340 + 32 * 3 - 190 * 3),
				false,
				0);
		}
	};
})());
