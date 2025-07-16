
let Enemy_Level3Boss_OrbiterSpikeProjectile = ((function () {

	let getEnemy = function (
			xMibi: number,
			yMibi: number,
			xSpeedInMibipixelsPerFrame: number,
			ySpeedInMibipixelsPerFrame: number,
			hasBossCrashedIntoWall: boolean,
			displayAngleScaled: number | null,
			frameCounter: number,
			screenWipeCountdown: number | null,
			enemyId: number): IEnemy & Level3BossSubMinionEnemy {

		let getSnapshot = function (): IEnemy & Level3BossSubMinionEnemy {
			return getEnemy(xMibi, yMibi, xSpeedInMibipixelsPerFrame, ySpeedInMibipixelsPerFrame, hasBossCrashedIntoWall, displayAngleScaled, frameCounter, screenWipeCountdown, enemyId);
		};

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, playerState, soundOutput, tilemap }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			frameCounter++;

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
					newRngSeed: rngSeed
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
						newRngSeed: rngSeed
					};
				}
			}

			return {
				enemies: [thisObj],
				nextEnemyId: nextEnemyId,
				newRngSeed: rng.getSeed()
			};
		};

		let getHitboxes = function () {
			return [{
				xMibi: xMibi - 3 * 3 * 1024,
				yMibi: yMibi - 3 * 3 * 1024,
				widthMibi: 6 * 3 * 1024,
				heightMibi: 6 * 3 * 1024
			}];
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		let render = function (displayOutput: IDisplayOutput) {

			if (displayAngleScaled === null)
				return;

			let spriteNum = Math.floor(frameCounter / 8) % 4;

			displayOutput.drawImageRotatedClockwise(
				GameImage.TinyFlameBlue,
				spriteNum <= 2 ? (spriteNum * 8) : 0,
				spriteNum <= 2 ? 0 : 8,
				8,
				8,
				(xMibi >> 10) - 4 * 3,
				(yMibi >> 10) - 4 * 3,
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
					enemyId
				}: {
					xMibi: number,
					yMibi: number,
					speedInMibipixelsPerFrame: number,
					angleScaled: number,
					enemyId: number
				}): IEnemy & Level3BossSubMinionEnemy {

			let xSpeedInMibipixelsPerFrame = (speedInMibipixelsPerFrame * DTMath.cosineScaled(angleScaled)) >> 10;
			let ySpeedInMibipixelsPerFrame = (speedInMibipixelsPerFrame * DTMath.sineScaled(angleScaled)) >> 10;

			return getEnemy(xMibi, yMibi, xSpeedInMibipixelsPerFrame, ySpeedInMibipixelsPerFrame, false, null, 0, null, enemyId);
		}
	};
})());
