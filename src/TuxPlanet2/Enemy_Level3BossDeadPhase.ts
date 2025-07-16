
let Enemy_Level3BossDeadPhase = ((function () {

	let getBossPhase = function (
			xMibi: number,
			yMibi: number,
			ySpeedInMibipixelsPerFrame: number,
			frameCounter: number): Level3BossPhase {

		let getSnapshot = function (): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, ySpeedInMibipixelsPerFrame, frameCounter);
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

			xMibi += 650;
			yMibi += ySpeedInMibipixelsPerFrame;
			ySpeedInMibipixelsPerFrame -= 180;

			if (yMibi < -1000 * 1024) {
				yMibi = -1000 * 1024;
				ySpeedInMibipixelsPerFrame = 0;
			}

			frameCounter++;

			let newNonMinionEnemies: IEnemy[] = [];

			if (frameCounter % 8 === 0) {
				let explodeXMibi = xMibi;
				let explodeYMibi = yMibi;

				explodeXMibi += (rng.nextInt(100) - 50) << 10;
				explodeYMibi += (rng.nextInt(60) - 50) << 10;

				newNonMinionEnemies.push(Enemy_Background_Explode.getEnemy({
					xMibi: explodeXMibi,
					yMibi: explodeYMibi,
					displayAngleScaled: rng.nextInt(4) * (90 * 128),
					scalingFactorScaled: 128 * 3,
					renderOnTop: true,
					enemyId: nextEnemyId++
				}));
			}

			return {
				newBossPhase: thisPhaseObj,
				newBossMinionEnemies: [],
				newNonMinionEnemies: newNonMinionEnemies,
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
			let spriteNum = Math.floor(frameCounter / 20) % 2;

			displayOutput.drawImageRotatedClockwise(
				GameImage.Yeti_Mirrored,
				spriteNum * 64,
				4 * 64,
				64,
				64,
				(xMibi >> 10) - 32 * 3,
				(yMibi >> 10) - 32 * 3,
				0,
				3 * 128);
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
			hasFinishedBossFight: function () { return true; },
			processFrame,
			render,
			getHitboxes: function () { return null; },
			getDamageboxes
		};
	};

	return {
		getBossPhase: function ({ xMibi, yMibi }: { xMibi: number, yMibi: number }): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, 5000, 0);
		}
	};
})());
