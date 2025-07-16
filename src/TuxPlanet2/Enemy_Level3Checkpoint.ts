
let Enemy_Level3Checkpoint = ((function () {

	let getEnemy = function (
		xMibi: number,
		yMibi: number,
		hasCreatedSavestate: boolean,
		enemyId: number): IEnemy {

		let thisEnemyArray: IEnemy[] | null = null;

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, playerState, soundOutput, tilemap }) {

			xMibi += tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();

			let x = xMibi >> 10;

			if (x < -250)
				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rngSeed
				};

			let shouldCreateAutoSavestate = false;

			if (!hasCreatedSavestate
					&& xMibi <= playerState.xMibi
					&& playerState.xMibi <= xMibi + 1024 * 3 * 3 * 16
					&& yMibi <= playerState.yMibi
					&& playerState.yMibi <= yMibi + 1024 * 3 * 16
					&& xMibi >= -1024 * 3 * 16) {

				hasCreatedSavestate = true;
				shouldCreateAutoSavestate = true;
			}

			if (thisEnemyArray === null)
				thisEnemyArray = [thisObj];

			return {
				enemies: thisEnemyArray,
				nextEnemyId: nextEnemyId,
				newRngSeed: rngSeed,
				shouldCreateAutoSavestate: shouldCreateAutoSavestate
			};
		};

		let getSnapshot = function (thisObj: IEnemy) {
			return getEnemy(xMibi, yMibi, hasCreatedSavestate, enemyId);
		};

		return {
			getSnapshot,
			isBullet: false,
			isBackground: true,
			processFrame,
			getHitboxes: function () { return null; },
			getDamageboxes: function () { return null; },
			onCollideWithPlayer: function () { return true; },
			onCollideWithPlayerBullet: function () { return false; },
			onScreenWipe: function (countdown: number) { },
			render: function (displayOutput: IDisplayOutput) { },
			enemyId
		};
	};

	return {
		getEnemy: function ({
				xMibi,
				yMibi,
				enemyId
			}: {
				xMibi: number,
				yMibi: number,
				enemyId: number
			}): IEnemy {

			return getEnemy(xMibi, yMibi, false, enemyId);
		}
	};
})());
