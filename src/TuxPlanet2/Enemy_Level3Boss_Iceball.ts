
let Enemy_Level3Boss_Iceball = ((function () {

	let getEnemy = function (
			xMibi: number,
			yMibi: number,
			xSpeedInMibipixelsPerFrame: number,
			ySpeedInMibipixelsPerFrame: number,
			hasBossCrashedIntoWall: boolean,
			displayAngleScaled: number | null,
			screenWipeCountdown: number | null,
			gameImage: GameImage,
			enemyId: number): IEnemy & Level3BossSubMinionEnemy {

		let thisEnemyArray: IEnemy[] | null = null;

		let getSnapshot = function (): IEnemy & Level3BossSubMinionEnemy {
			return getEnemy(xMibi, yMibi, xSpeedInMibipixelsPerFrame, ySpeedInMibipixelsPerFrame, hasBossCrashedIntoWall, displayAngleScaled, screenWipeCountdown, gameImage, enemyId);
		};

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, playerState, soundOutput, tilemap }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			if (tilemap.isSolid(xMibi, yMibi)) {
				let poof = Enemy_Background_Poof.getEnemy({
					xMibi: xMibi,
					yMibi: yMibi,
					scalingFactorScaled: 192,
					enemyId: nextEnemyId++
				});
				return {
					enemies: [poof],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};
			}

			if (hasBossCrashedIntoWall) 
				ySpeedInMibipixelsPerFrame -= 20;

			xMibi += xSpeedInMibipixelsPerFrame;
			yMibi += ySpeedInMibipixelsPerFrame;

			displayAngleScaled = -90 * 128 - DTMath.arcTangentScaledSafe(xSpeedInMibipixelsPerFrame, ySpeedInMibipixelsPerFrame);

			if (screenWipeCountdown !== null) {
				screenWipeCountdown--;

				if (screenWipeCountdown <= 0) {
					let poof = Enemy_Background_Poof.getEnemy({
						xMibi: xMibi,
						yMibi: yMibi,
						scalingFactorScaled: 3 * 128,
						enemyId: nextEnemyId++
					});
					return {
						enemies: [poof],
						nextEnemyId: nextEnemyId,
						newRngSeed: rng.getSeed()
					};
				}
			}

			if (thisEnemyArray === null)
				thisEnemyArray = [thisObj];

			return {
				enemies: thisEnemyArray,
				nextEnemyId: nextEnemyId,
				newRngSeed: rng.getSeed()
			};
		};

		let getHitboxes = function () {
			return [{
				xMibi: xMibi - 8 * 1024,
				yMibi: yMibi - 8 * 1024,
				widthMibi: 17 * 1024,
				heightMibi: 17 * 1024
			}];
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		let render = function (displayOutput: IDisplayOutput) {

			if (displayAngleScaled === null)
				return;

			displayOutput.drawImageRotatedClockwise(
				gameImage,
				0,
				0,
				6,
				6,
				(xMibi >> 10) - 3 * 3,
				(yMibi >> 10) - 3 * 3,
				displayAngleScaled,
				3 * 128);
		};

		let notifyBossCrashIntoWall = function (): void {
			if (ySpeedInMibipixelsPerFrame > 0)
				ySpeedInMibipixelsPerFrame = ySpeedInMibipixelsPerFrame >> 2;
			hasBossCrashedIntoWall = true;
		};

		return {
			getLevel3BossSubMinionEnemyId: function () { return enemyId; },
			notifyBossCrashIntoWall,
			getSnapshot,
			isBullet: true,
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
					yMibi,
					speedInMibipixelsPerFrame,
					angleScaled,
					gameImage,
					enemyId
				}: {
					xMibi: number,
					yMibi: number,
					speedInMibipixelsPerFrame: number,
					angleScaled: number,
					gameImage: GameImage,
					enemyId: number
				}): IEnemy & Level3BossSubMinionEnemy {

			let xSpeedInMibipixelsPerFrame = (speedInMibipixelsPerFrame * DTMath.cosineScaled(angleScaled)) >> 10;
			let ySpeedInMibipixelsPerFrame = (speedInMibipixelsPerFrame * DTMath.sineScaled(angleScaled)) >> 10;

			return getEnemy(xMibi, yMibi, xSpeedInMibipixelsPerFrame, ySpeedInMibipixelsPerFrame, false, null, null, gameImage, enemyId);
		}
	};
})());
