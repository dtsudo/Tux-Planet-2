
let Enemy_Level3BossJumpPhase = ((function () {

	const FIRST_JUMP_COOLDOWN = 120;
	const SUBSEQUENT_JUMP_COOLDOWN = 60;

	let getBossPhase = function (
		xMibi: number,
		yMibi: number,
		xSpeedInMibipixelsPerFrame: number,
		ySpeedInMibipixelsPerFrame: number,
		isFacingRight: boolean,
		jumpCooldown: number | null,
		numJumpsCompleted: number,
		animationFrameCounter: number): Level3BossPhase {

		let getSnapshot = function (): Level3BossPhase {
			return getBossPhase(xMibi, yMibi, xSpeedInMibipixelsPerFrame, ySpeedInMibipixelsPerFrame, isFacingRight, jumpCooldown, numJumpsCompleted, animationFrameCounter);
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

			let hasBossJump1Finished = false;
			let hasBossJump2Finished = false;
			let hasBossJump3Finished = false;

			let newBossMinionEnemies: (IEnemy & Level3BossMinionEnemy)[] = [];

			if (jumpCooldown !== null) {
				isFacingRight = playerState.xMibi > xMibi;
				jumpCooldown--;

				if (jumpCooldown <= 0) {

					if (numJumpsCompleted === 3) {
						return {
							newBossPhase: Enemy_Level3BossThrowPhase.getBossPhase({ xMibi: xMibi, yMibi: yMibi, isFacingRight: isFacingRight }),
							newBossMinionEnemies: newBossMinionEnemies,
							newNonMinionEnemies: [],
							newRngSeed: rngSeed,
							nextEnemyId: nextEnemyId,
							hasBossJump1Finished: hasBossJump1Finished,
							hasBossJump2Finished: hasBossJump2Finished,
							hasBossJump3Finished: hasBossJump3Finished,
							hasBossCrashedIntoWall: false,
							shouldCreateAutoSavestate: false
						};
					}

					ySpeedInMibipixelsPerFrame = 10160;
					let deltaX = playerState.xMibi - xMibi;
					xSpeedInMibipixelsPerFrame = Math.floor(deltaX * 9 / 1000);
					jumpCooldown = null;
					animationFrameCounter = 0;
				}
			} else {
				let proposedNewXMibi = xMibi + xSpeedInMibipixelsPerFrame;

				if (!tilemap.isSolid(proposedNewXMibi - 24 * 3 * 1024, yMibi) && !tilemap.isSolid(proposedNewXMibi + 24 * 3 * 1024, yMibi))
					xMibi = proposedNewXMibi;
				else
					xSpeedInMibipixelsPerFrame = 0;

				let proposedNewYMibi = yMibi + ySpeedInMibipixelsPerFrame;

				if (!tilemap.isSolid(xMibi, proposedNewYMibi + 32 * 3 * 1024))
					yMibi = proposedNewYMibi;
				else 
					ySpeedInMibipixelsPerFrame = 0;

				ySpeedInMibipixelsPerFrame -= 180;

				let hasLanded = false;
				while (tilemap.isSolid(xMibi, yMibi - 32 * 3 * 1024 + 1024)) {
					hasLanded = true;
					yMibi += 1024;
				}
				while (tilemap.isSolid(xMibi, yMibi - 32 * 3 * 1024 + 128)) {
					hasLanded = true;
					yMibi += 128;
				}
				while (tilemap.isSolid(xMibi, yMibi - 32 * 3 * 1024 + 8)) {
					hasLanded = true;
					yMibi += 8;
				}
				while (tilemap.isSolid(xMibi, yMibi - 32 * 3 * 1024)) {
					hasLanded = true;
					yMibi += 1;
				}

				if (hasLanded) {
					soundOutput.playSound(GameSound.Explosion00, 100);

					newBossMinionEnemies.push(Enemy_Level3Boss_BigSpark.getEnemy({
						xMibi: xMibi - 1024 * 35,
						yMibi: yMibi - 32 * 3 * 1024,
						isFacingRight: false,
						bossEnemyId: bossEnemyId,
						enemyId: nextEnemyId++
					}));
					newBossMinionEnemies.push(Enemy_Level3Boss_BigSpark.getEnemy({
						xMibi: xMibi + 1024 * 35,
						yMibi: yMibi - 32 * 3 * 1024,
						isFacingRight: true,
						bossEnemyId: bossEnemyId,
						enemyId: nextEnemyId++
					}));

					xSpeedInMibipixelsPerFrame = 0;
					ySpeedInMibipixelsPerFrame = 0;
					isFacingRight = playerState.xMibi > xMibi;
					numJumpsCompleted++;
					jumpCooldown = SUBSEQUENT_JUMP_COOLDOWN;

					if (numJumpsCompleted === 1)
						hasBossJump1Finished = true;
					else if (numJumpsCompleted === 2)
						hasBossJump2Finished = true;
					else if (numJumpsCompleted === 3)
						hasBossJump3Finished = true;
				}
			}

			animationFrameCounter++;

			return {
				newBossPhase: thisPhaseObj,
				newBossMinionEnemies: newBossMinionEnemies,
				newNonMinionEnemies: [],
				newRngSeed: rngSeed,
				nextEnemyId: nextEnemyId,
				hasBossJump1Finished: hasBossJump1Finished,
				hasBossJump2Finished: hasBossJump2Finished,
				hasBossJump3Finished: hasBossJump3Finished,
				hasBossCrashedIntoWall: false,
				shouldCreateAutoSavestate: false
			};
		};

		let render = function (displayOutput: IDisplayOutput): void {

			let imageX: number;
			if (jumpCooldown !== null)
				imageX = jumpCooldown <= Math.floor(SUBSEQUENT_JUMP_COOLDOWN / 2) ? 1 : 0;
			else if (ySpeedInMibipixelsPerFrame > 0)
				imageX = animationFrameCounter < 30 ? 2 : 3;
			else
				imageX = 4;

			displayOutput.drawImageRotatedClockwise(
				isFacingRight ? GameImage.Yeti : GameImage.Yeti_Mirrored,
				imageX * 64,
				3 * 64,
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
			let damageboxes = [{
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

			if (jumpCooldown === null && ySpeedInMibipixelsPerFrame < 0)
				damageboxes.push({
					xMibi: xMibi - 12 * 3 * 1024,
					yMibi: yMibi + 16 * 3 * 1024,
					widthMibi: 24 * 3 * 1024,
					heightMibi: 12 * 3 * 1024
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
			return getBossPhase(xMibi, yMibi, 0, 0, isFacingRight, FIRST_JUMP_COOLDOWN, 0, 0);
		}
	};
})());
