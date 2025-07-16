
let Enemy_Level3BossCrashPhase = ((function () {

	let getBossPhase = function (
		xMibi: number,
		yMibi: number,
		ySpeedInMibipixelsPerFrame: number,
		isFacingRight: boolean,
		frameCounter: number): Level3BossPhase {

		let getSnapshot = function (): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, ySpeedInMibipixelsPerFrame, isFacingRight, frameCounter);
		};

		let processFrame = function ({ thisPhaseObj, rngSeed, nextEnemyId, difficulty, playerState, tilemap, soundOutput }: {
					thisPhaseObj: Level3BossPhase,
					rngSeed: number,
					nextEnemyId: number,
					difficulty: Difficulty,
					playerState: PlayerState,
					tilemap: Tilemap,
					soundOutput: ISoundOutput
				}) {

			frameCounter++;

			if (ySpeedInMibipixelsPerFrame < 0 && tilemap.isSolid(xMibi, yMibi - 32 * 3 * 1024)) {
				while (tilemap.isSolid(xMibi, yMibi - 32 * 3 * 1024 + 10)) {
					yMibi += 10;
				}
				while (tilemap.isSolid(xMibi, yMibi - 32 * 3 * 1024)) {
					yMibi += 1;
				}

				return {
					newBossPhase: Enemy_Level3BossStunnedPhase.getBossPhase({ xMibi: xMibi, yMibi: yMibi, isFacingRight: isFacingRight }),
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
			}

			if (isFacingRight)
				xMibi -= 4096;
			else
				xMibi += 4096;

			yMibi += ySpeedInMibipixelsPerFrame;

			ySpeedInMibipixelsPerFrame -= 180;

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

			let spriteNum = Math.floor(frameCounter / 20) % 2;

			displayOutput.drawImageRotatedClockwise(
				isFacingRight ? GameImage.Yeti : GameImage.Yeti_Mirrored,
				spriteNum * 64,
				4 * 64,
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
			return [{
				xMibi: xMibi - 16 * 3 * 1024,
				yMibi: yMibi - 32 * 3 * 1024,
				widthMibi: 32 * 3 * 1024,
				heightMibi: 32 * 3 * 1024
			}, {
				xMibi: xMibi - 9 * 3 * 1024,
				yMibi: yMibi,
				widthMibi: 18 * 3 * 1024,
				heightMibi: 16 * 3 * 1024
			}, {
				xMibi: xMibi - 4 * 3 * 1024,
				yMibi: yMibi + 16 * 3 * 1024,
				widthMibi: 8 * 3 * 1024,
				heightMibi: 4 * 3 * 1024
			}];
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
			return getBossPhase(xMibi, yMibi, 5000, isFacingRight, 0);
		}
	};
})());
