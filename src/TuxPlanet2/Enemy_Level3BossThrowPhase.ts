
let Enemy_Level3BossThrowPhase = ((function () {

	let getBossPhase = function (
		xMibi: number,
		yMibi: number,
		isFacingRight: boolean,
		frameCounter: number): Level3BossPhase {

		let getSnapshot = function (): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, isFacingRight, frameCounter);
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

			let newBossMinionEnemies: (IEnemy & Level3BossMinionEnemy)[] = [];

			if (frameCounter === 24) {

				newBossMinionEnemies.push(Enemy_Level3Boss_Snowball.getEnemy({
					xMibi: xMibi + 1024 * 30 * (isFacingRight ? 1 : -1),
					yMibi: yMibi + 1024 * 20,
					isFacingRight: isFacingRight,
					ySpeedInMibipixelsPerFrame: 6700,
					bossEnemyId: bossEnemyId,
					difficulty: difficulty,
					enemyId: nextEnemyId++
				}));
			}

			if (frameCounter === 60) {
				return {
					newBossPhase: Enemy_Level3BossChargePhase.getBossPhase({ xMibi: xMibi, yMibi: yMibi, isFacingRight: playerState.xMibi > xMibi }),
					newBossMinionEnemies: newBossMinionEnemies,
					newNonMinionEnemies: [],
					newRngSeed: rngSeed,
					nextEnemyId: nextEnemyId,
					hasBossJump1Finished: false,
					hasBossJump2Finished: false,
					hasBossJump3Finished: false,
					hasBossCrashedIntoWall: false,
					shouldCreateAutoSavestate: false
				};
			}

			return {
				newBossPhase: thisPhaseObj,
				newBossMinionEnemies: newBossMinionEnemies,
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

			let imageX: number;
			if (frameCounter < 24)
				imageX = 0;
			else if (frameCounter < 28)
				imageX = 1;
			else if (frameCounter < 32)
				imageX = 2;
			else
				imageX = 3;

			displayOutput.drawImageRotatedClockwise(
				isFacingRight ? GameImage.Yeti : GameImage.Yeti_Mirrored,
				imageX * 64,
				5 * 64,
				64,
				64,
				(xMibi >> 10) - 32 * 3,
				(yMibi >> 10) - 32 * 3,
				0,
				3 * 128);
		};

		let getHitboxes = function () {
			return [{
				xMibi: xMibi - 16 * 3 * 1024,
				yMibi: yMibi - 24 * 3 * 1024,
				widthMibi: 32 * 3 * 1024,
				heightMibi: 32 * 3 * 1024
			}, {
				xMibi: xMibi - 12 * 3 * 1024,
				yMibi: yMibi + 8 * 3 * 1024,
				widthMibi: 24 * 3 * 1024,
				heightMibi: 8 * 3 * 1024
			}];
		};

		let getDamageboxes = function () {

			let damageboxes = [];

			damageboxes.push({
				xMibi: xMibi - 16 * 3 * 1024,
				yMibi: yMibi - 32 * 3 * 1024,
				widthMibi: 32 * 3 * 1024,
				heightMibi: 40 * 3 * 1024
			});

			damageboxes.push({
				xMibi: xMibi - 12 * 3 * 1024,
				yMibi: yMibi + 8 * 3 * 1024,
				widthMibi: 24 * 3 * 1024,
				heightMibi: 8 * 3 * 1024
			});

			if (frameCounter < 24)
				damageboxes.push({
					xMibi: xMibi + (isFacingRight ? (-16 * 3 * 1024) : 0),
					yMibi: yMibi + 16 * 3 * 1024,
					widthMibi: 16 * 3 * 1024,
					heightMibi: 8 * 3 * 1024
				});
			else
				damageboxes.push({
					xMibi: xMibi + (isFacingRight ? 0 : (-16 * 3 * 1024)),
					yMibi: yMibi + 16 * 3 * 1024,
					widthMibi: 16 * 3 * 1024,
					heightMibi: 8 * 3 * 1024
				});

			return damageboxes;
		};

		return {
			getSnapshot,
			getXMibi: function () { return xMibi; },
			getYMibi: function () { return yMibi; },
			hasStartedBossFight: function () { return true; },
			hasFinishedBossFight: function () { return false; },
			processFrame,
			render,
			getHitboxes,
			getDamageboxes
		};
	};

	return {
		getBossPhase: function ({ xMibi, yMibi, isFacingRight }: { xMibi: number, yMibi: number, isFacingRight: boolean }): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, isFacingRight, 0);
		}
	};
})());
