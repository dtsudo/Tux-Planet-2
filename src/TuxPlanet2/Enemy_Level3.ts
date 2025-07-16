
let Enemy_Level3 = ((function () {

	let getEnemy = function (enemyId: number): IEnemy {

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, difficulty, tilemap }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			let enemies = [thisObj];

			let newTilemapEnemies = tilemap.getNewEnemies();

			for (let newTilemapEnemy of newTilemapEnemies) {

				if (newTilemapEnemy.id === 0) {
					enemies.push(Enemy_Flyamanita.getEnemy({
						xMibi: newTilemapEnemy.xMibi,
						yInitialMibi: newTilemapEnemy.yMibi,
						yAngleScaled: rng.nextInt(360 * 128),
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 1) {
					enemies.push(Enemy_Smartcap.getEnemy({
						xInitialMibi: newTilemapEnemy.xMibi,
						yInitialMibi: newTilemapEnemy.yMibi,
						isFacingRight: false,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 2) {
					enemies.push(Enemy_Snowball.getEnemy({
						xInitialMibi: newTilemapEnemy.xMibi,
						yInitialMibi: newTilemapEnemy.yMibi,
						isFacingRight: false,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 3) {
					enemies.push(Enemy_Snowfly.getEnemy({
						xMibi: newTilemapEnemy.xMibi,
						yInitialMibi: newTilemapEnemy.yMibi,
						yAngleScaled: rng.nextInt(360 * 128),
						attackAngle1: rng.nextInt(360 * 128),
						attackAngle2: rng.nextInt(360 * 128),
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 4) {
					enemies.push(Enemy_OgJumpy.getEnemy({
						xInitialMibi: newTilemapEnemy.xMibi,
						yInitialMibi: newTilemapEnemy.yMibi,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 5) {
					enemies.push(Enemy_FireChainSpawner.getEnemy({
						xMibi: newTilemapEnemy.xMibi + 1024 * 8 * 3,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 6) {
					enemies.push(Enemy_Sawblade.getEnemy({
						xMibi: newTilemapEnemy.xMibi,
						yMibi: newTilemapEnemy.yMibi,
						speedInMibipixelsPerFrame: 3072,
						direction: EnemySawbladeDirection.Up,
						movementLowerBound: newTilemapEnemy.yMibi,
						movementUpperBound: newTilemapEnemy.yMibi + 1024 * 3 * 4 * 16,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 7) {
					enemies.push(Enemy_Sawblade.getEnemy({
						xMibi: newTilemapEnemy.xMibi,
						yMibi: newTilemapEnemy.yMibi,
						speedInMibipixelsPerFrame: 4608,
						direction: EnemySawbladeDirection.Up,
						movementLowerBound: newTilemapEnemy.yMibi,
						movementUpperBound: newTilemapEnemy.yMibi + 1024 * 3 * 7 * 16,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
					enemies.push(Enemy_Sawblade.getEnemy({
						xMibi: newTilemapEnemy.xMibi + 1024 * 3 * 16,
						yMibi: newTilemapEnemy.yMibi + 1024 * 3 * 7 * 16,
						speedInMibipixelsPerFrame: 4608,
						direction: EnemySawbladeDirection.Down,
						movementLowerBound: newTilemapEnemy.yMibi,
						movementUpperBound: newTilemapEnemy.yMibi + 1024 * 3 * 7 * 16,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 8) {
					enemies.push(Enemy_Sawblade.getEnemy({
						xMibi: newTilemapEnemy.xMibi,
						yMibi: newTilemapEnemy.yMibi,
						speedInMibipixelsPerFrame: 3072,
						direction: EnemySawbladeDirection.Right,
						movementLowerBound: newTilemapEnemy.xMibi,
						movementUpperBound: newTilemapEnemy.xMibi + 1024 * 3 * 6 * 16,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 9) {
					enemies.push(Enemy_Sawblade.getEnemy({
						xMibi: newTilemapEnemy.xMibi,
						yMibi: newTilemapEnemy.yMibi,
						speedInMibipixelsPerFrame: 3072,
						direction: EnemySawbladeDirection.Up,
						movementLowerBound: newTilemapEnemy.yMibi,
						movementUpperBound: newTilemapEnemy.yMibi + 1024 * 3 * 7 * 16,
						difficulty: difficulty,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 10) {
					enemies.push(Enemy_Level3Checkpoint.getEnemy({
						xMibi: newTilemapEnemy.xMibi - 1024 * 3 * 8,
						yMibi: newTilemapEnemy.yMibi - 1024 * 3 * 8,
						enemyId: nextEnemyId++
					}));
				} else if (newTilemapEnemy.id === 11) {
					if (difficulty === Difficulty.Easy || difficulty === Difficulty.Normal) {
						enemies.push(Enemy_LargeFireChain_EasyNormal.getEnemy({
							xMibi: newTilemapEnemy.xMibi + 565248,
							yMibi: 350 * 1024,
							angleScaled: rng.nextInt(360 * 128),
							shouldRotateClockwise: rng.nextBool(),
							difficulty: difficulty,
							enemyId: nextEnemyId++
						}));
					} else if (difficulty === Difficulty.Hard) {
						enemies.push(Enemy_LargeFireChain_Hard.getEnemy({
							xMibi: newTilemapEnemy.xMibi + 565248,
							yMibi: 350 * 1024,
							angleScaled: rng.nextInt(360 * 128),
							shouldRotateClockwise: rng.nextBool(),
							enemyId: nextEnemyId++
						}));
					} else {
						throw new Error("Unrecognized difficulty");
					}
				} else if (newTilemapEnemy.id === 12) {
					enemies.push(Enemy_Level3BossCreator.getEnemy({
						xMibi: newTilemapEnemy.xMibi - 1024 * 3 * 8,
						enemyId: nextEnemyId++
					}));
				} else {
					throw new Error("Unrecognized id: " + newTilemapEnemy.id);
				}
			}

			let returnVal: EnemyProcessFrameResult = {
				enemies: enemies,
				nextEnemyId: nextEnemyId,
				newRngSeed: rng.getSeed()
			};

			if (!tilemap.hasReachedEndOfMap())
				returnVal.musicToPlay = GameMusic.Level3Theme;

			return returnVal;
		};

		let getSnapshot = function (thisObj: IEnemy) {
			return getEnemy(enemyId);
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
		getEnemy: function ({ enemyId }: { enemyId: number }): IEnemy {
			return getEnemy(enemyId);
		}
	};
})());
