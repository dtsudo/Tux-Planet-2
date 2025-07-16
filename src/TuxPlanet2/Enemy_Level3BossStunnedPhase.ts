
let Enemy_Level3BossStunnedPhase = ((function () {

	let getBossPhase = function (
		xMibi: number,
		yMibi: number,
		isFacingRight: boolean,
		frameCounter: number): Level3BossPhase {

		let getSnapshot = function (): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, isFacingRight, frameCounter);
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

			if (frameCounter === 650) {
				return {
					newBossPhase: Enemy_Level3BossJumpPhase.getBossPhase({ xMibi: xMibi, yMibi: yMibi, isFacingRight: xMibi < playerState.xMibi }),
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

			let spriteNum: number;

			if (frameCounter <= 430)
				spriteNum = (Math.floor(frameCounter / 20) % 2) + 2;
			else
				spriteNum = (Math.floor(frameCounter / 20) % 4) + 4;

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
				heightMibi: 16 * 3 * 1024
			}, {
				xMibi: xMibi - 10 * 3 * 1024,
				yMibi: yMibi - 8 * 3 * 1024,
				widthMibi: 20 * 3 * 1024,
				heightMibi: 12 * 3 * 1024
			}];
		};

		let getDamageboxes = function () {
			return [{
				xMibi: xMibi - 20 * 3 * 1024,
				yMibi: yMibi - 32 * 3 * 1024,
				widthMibi: 40 * 3 * 1024,
				heightMibi: 24 * 3 * 1024
			}, {
				xMibi: xMibi - 10 * 3 * 1024,
				yMibi: yMibi - 8 * 3 * 1024,
				widthMibi: 20 * 3 * 1024,
				heightMibi: 16 * 3 * 1024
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
			return getBossPhase(xMibi, yMibi, isFacingRight, 0);
		}
	};
})());
