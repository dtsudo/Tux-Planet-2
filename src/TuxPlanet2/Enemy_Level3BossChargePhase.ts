
let Enemy_Level3BossChargePhase = ((function () {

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

			if (frameCounter > 60) {

				let hasBossCrashedIntoWall = false;

				if (isFacingRight) {
					xMibi += 16667;
					if (tilemap.isSolid(xMibi + 32 * 3 * 1024, yMibi))
						hasBossCrashedIntoWall = true;
				} else {
					xMibi -= 16667;
					if (tilemap.isSolid(xMibi - 32 * 3 * 1024, yMibi))
						hasBossCrashedIntoWall = true;
				}

				if (hasBossCrashedIntoWall) {
					soundOutput.playSound(GameSound.Explosion00, 100);

					while (tilemap.isSolid(xMibi + 32 * 3 * 1024 - 100, yMibi))
						xMibi -= 100;
					while (tilemap.isSolid(xMibi + 32 * 3 * 1024 - 10, yMibi))
						xMibi -= 10;
					while (tilemap.isSolid(xMibi + 32 * 3 * 1024, yMibi))
						xMibi--;
					while (tilemap.isSolid(xMibi - 32 * 3 * 1024 + 100, yMibi))
						xMibi += 100;
					while (tilemap.isSolid(xMibi - 32 * 3 * 1024 + 10, yMibi))
						xMibi += 10;
					while (tilemap.isSolid(xMibi - 32 * 3 * 1024, yMibi))
						xMibi++;

					return {
						newBossPhase: Enemy_Level3BossCrashPhase.getBossPhase({ xMibi: xMibi, yMibi: yMibi, isFacingRight: isFacingRight }),
						newBossMinionEnemies: [],
						newNonMinionEnemies: [],
						newRngSeed: rngSeed,
						nextEnemyId: nextEnemyId,
						hasBossJump1Finished: false,
						hasBossJump2Finished: false,
						hasBossJump3Finished: false,
						hasBossCrashedIntoWall: true,
						shouldCreateAutoSavestate: false
					};
				}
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

			let spriteNum = Math.floor(frameCounter / 3) % 8;

			displayOutput.drawImageRotatedClockwise(
				isFacingRight ? GameImage.Yeti : GameImage.Yeti_Mirrored,
				spriteNum * 64,
				2 * 64,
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
				heightMibi: 40 * 3 * 1024
			}, {
				xMibi: xMibi - 12 * 3 * 1024,
				yMibi: yMibi + 8 * 3 * 1024,
				widthMibi: 24 * 3 * 1024,
				heightMibi: 8 * 3 * 1024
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
