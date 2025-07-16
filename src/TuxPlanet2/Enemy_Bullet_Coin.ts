
let Enemy_Bullet_Coin = ((function () {

	let getEnemy = function (
		xMibi: number,
		yMibi: number,
		xSpeedInMibipixelsPerFrame: number,
		ySpeedInMibipixelsPerFrame: number,
		hitboxOffsets: { xMibiOffset: number, yMibiOffset: number }[],
		displayAngleScaled: number,
		screenWipeCountdown: number | null,
		enemyId: number): IEnemy {

		let thisEnemyArray: IEnemy[] | null = null;

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, playerState, soundOutput, tilemap }) {

			xMibi += xSpeedInMibipixelsPerFrame + tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();
			yMibi += ySpeedInMibipixelsPerFrame;

			let x = xMibi >> 10;
			let y = yMibi >> 10;

			if (x < -50 || x > GlobalConstants.WINDOW_WIDTH + 50 || y < -50 || y > GlobalConstants.WINDOW_HEIGHT + 50)
				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rngSeed
				};

			let hasCollidedWithTilemap = false;

			for (let hitboxOffset of hitboxOffsets) {
				if (tilemap.isSolid(xMibi + hitboxOffset.xMibiOffset, yMibi + hitboxOffset.yMibiOffset)) {
					hasCollidedWithTilemap = true;
					break;
				}
			}

			if (hasCollidedWithTilemap) {
				let poof = Enemy_Background_Poof.getEnemy({ xMibi: xMibi, yMibi: yMibi, scalingFactorScaled: 3 * 128, enemyId: nextEnemyId++ });
				return {
					enemies: [poof],
					nextEnemyId: nextEnemyId,
					newRngSeed: rngSeed
				};
			}

			if (screenWipeCountdown !== null) {
				screenWipeCountdown--;

				if (screenWipeCountdown <= 0) {
					let poof = Enemy_Background_Poof.getEnemy({ xMibi: xMibi, yMibi: yMibi, scalingFactorScaled: 3 * 128, enemyId: nextEnemyId++ });
					return {
						enemies: [poof],
						nextEnemyId: nextEnemyId,
						newRngSeed: rngSeed
					};
				}
			}

			if (thisEnemyArray === null)
				thisEnemyArray = [thisObj];

			return {
				enemies: thisEnemyArray,
				nextEnemyId: nextEnemyId,
				newRngSeed: rngSeed
			};
		};

		let getHitboxes = function () {
			let hitboxes: Hitbox[] = [];

			for (let hitboxOffset of hitboxOffsets) {
				hitboxes.push({
					xMibi: xMibi - 2 * 3 * 1024 + hitboxOffset.xMibiOffset,
					yMibi: yMibi - 2 * 3 * 1024 + hitboxOffset.yMibiOffset,
					widthMibi: 4 * 3 * 1024,
					heightMibi: 4 * 3 * 1024
				});
			}

			return hitboxes;
		};

		let getSnapshot = function (thisObj: IEnemy) {
			// Note that hitboxOffsets is immutable
			return getEnemy(xMibi, yMibi, xSpeedInMibipixelsPerFrame, ySpeedInMibipixelsPerFrame, hitboxOffsets, displayAngleScaled, screenWipeCountdown, enemyId);
		};

		let render = function (displayOutput: IDisplayOutput) {

			displayOutput.drawImageRotatedClockwise(
				GameImage.Coin,
				32,
				0,
				16,
				16,
				(xMibi >> 10) - 8 * 3,
				(yMibi >> 10) - 8 * 3,
				displayAngleScaled,
				3 * 128);
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		return {
			getSnapshot,
			enemyId,
			isBullet: true,
			isBackground: false,
			processFrame,
			getHitboxes,
			getDamageboxes: function () { return null; },
			onCollideWithPlayer: function () { return true; },
			onCollideWithPlayerBullet: function () { return false; },
			onScreenWipe,
			render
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
			}): IEnemy {

			angleScaled = DTMath.normalizeDegreesScaled(angleScaled);

			let xSpeedInMibipixelsPerFrame = (speedInMibipixelsPerFrame * DTMath.cosineScaled(angleScaled)) >> 10;
			let ySpeedInMibipixelsPerFrame = (speedInMibipixelsPerFrame * DTMath.sineScaled(angleScaled)) >> 10;

			let hitboxOffsets: { xMibiOffset: number, yMibiOffset: number }[] = [];

			hitboxOffsets.push({
				xMibiOffset: 4 * 3 * DTMath.cosineScaled(angleScaled),
				yMibiOffset: 4 * 3 * DTMath.sineScaled(angleScaled)
			});

			hitboxOffsets.push({
				xMibiOffset: -(hitboxOffsets[0].xMibiOffset),
				yMibiOffset: -(hitboxOffsets[0].yMibiOffset)
			});

			hitboxOffsets.push({
				xMibiOffset: 0,
				yMibiOffset: 0
			});

			let displayAngleScaled = -angleScaled + 90 * 128;

			return getEnemy(xMibi, yMibi, xSpeedInMibipixelsPerFrame, ySpeedInMibipixelsPerFrame, hitboxOffsets, displayAngleScaled, null, enemyId);
		}
	};
})());
