
let Enemy_Level3BossCreator = ((function () {

	let getEnemy = function (xMibi: number, enemyId: number): IEnemy {

		let getSnapshot = function (thisObj: IEnemy) {
			return getEnemy(xMibi, enemyId);
		};

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, playerState, difficulty, tilemap }) {

			xMibi += tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();

			if (playerState.xMibi >= xMibi) {
				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rngSeed,
					cutscene: Cutscene_Level3Boss.getCutscene({
						xMibi: xMibi + 1024 * 48 * 4
					})
				};
			}

			return {
				enemies: [thisObj],
				nextEnemyId: nextEnemyId,
				newRngSeed: rngSeed
			};
		};

		return {
			getSnapshot,
			isBullet: false,
			isBackground: true,
			processFrame,
			getHitboxes: function () { return null; },
			getDamageboxes: function () { return null; },
			onCollideWithPlayer: function () { return false; },
			onCollideWithPlayerBullet: function () { return false; },
			onScreenWipe: function () { },
			render: function (displayOutput: IDisplayOutput) { },
			enemyId
		};
	};

	return {
		getEnemy: function ({ xMibi, enemyId }: { xMibi: number, enemyId: number }): IEnemy {
			return getEnemy(xMibi, enemyId);
		}
	};
})());
