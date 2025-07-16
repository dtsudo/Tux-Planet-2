
let Enemy_Level3BossIntro2Phase = ((function () {

	let getBossPhase = function (
			xMibi: number,
			yMibi: number,
			frameCounter: number): Level3BossPhase {

		let getSnapshot = function (): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, frameCounter);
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

			frameCounter++;

			if (frameCounter >= 320) {

				let icicles: (IEnemy & Level3BossMinionEnemy)[] = [];

				for (let i = 0; i < 19; i++) {
					icicles.push(Enemy_Level3Boss_Icicle.getEnemy({
						xMibi: (64 + i * 48) * 1024,
						bossEnemyId: bossEnemyId,
						enemyId: nextEnemyId++
					}));
				}

				return {
					newBossPhase: Enemy_Level3BossJumpPhase.getBossPhase({ xMibi: xMibi, yMibi: yMibi, isFacingRight: false }),
					newBossMinionEnemies: icicles,
					newNonMinionEnemies: [],
					newRngSeed: rngSeed,
					nextEnemyId: nextEnemyId,
					hasBossJump1Finished: false,
					hasBossJump2Finished: false,
					hasBossJump3Finished: false,
					hasBossCrashedIntoWall: false,
					shouldCreateAutoSavestate: true
				};
			}

			return {
				newBossPhase: thisPhaseObj,
				newBossMinionEnemies: [],
				newNonMinionEnemies: [],
				newRngSeed: rngSeed,
				nextEnemyId: nextEnemyId,
				hasBossJump1Finished: false,
				hasBossJump2Finished: false,
				hasBossJump3Finished: false,
				hasBossCrashedIntoWall: false,
				shouldCreateAutoSavestate: false
			};
		};

		let render = function (displayOutput: IDisplayOutput): void {
			if (frameCounter <= 120) {
				let spriteNum = Math.floor(frameCounter / 13) % 8;

				displayOutput.drawImageRotatedClockwise(
					GameImage.Yeti_Mirrored,
					spriteNum * 64,
					0,
					64,
					64,
					(xMibi >> 10) - 32 * 3,
					(yMibi >> 10) - 32 * 3,
					0,
					3 * 128);
			} else {
				let spriteNum = Math.floor((frameCounter - 120) / 10) % 4;

				displayOutput.drawImageRotatedClockwise(
					GameImage.Yeti_Mirrored,
					spriteNum * 64 + 256,
					64 * 5,
					64,
					64,
					(xMibi >> 10) - 32 * 3,
					(yMibi >> 10) - 32 * 3,
					0,
					3 * 128);
			}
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
		getBossPhase: function ({ xMibi, yMibi }: { xMibi: number, yMibi: number }): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, 0);
		}
	};
})());
