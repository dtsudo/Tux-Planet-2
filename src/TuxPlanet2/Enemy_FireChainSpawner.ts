
let Enemy_FireChainSpawner = ((function () {

	let getAttackCooldown = function (difficulty: Difficulty): number {
		switch (difficulty) {
			case Difficulty.Easy: return 575;
			case Difficulty.Normal: return 450;
			case Difficulty.Hard: return 275;
		}
	};

	let getEnemy = function (
		xMibi: number,
		attackCooldown: number | null,
		screenWipeCountdown: number | null,
		difficulty: Difficulty,
		enemyId: number): IEnemy {

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, difficulty, playerState, tilemap, soundOutput }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			if (screenWipeCountdown !== null && screenWipeCountdown <= 0) {
				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};
			}

			xMibi += tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();

			if (xMibi < -1000 * 1024)
				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};

			let enemies = [thisObj];

			if (attackCooldown === null)
				attackCooldown = rng.nextInt(getAttackCooldown(difficulty));

			attackCooldown--;
			if (attackCooldown <= 0 && screenWipeCountdown === null) {
				attackCooldown = getAttackCooldown(difficulty);

				enemies.push(Enemy_FireChain.getEnemy({
					xMibi: xMibi,
					angleScaled: rng.nextInt(360 * 128),
					difficulty: difficulty,
					enemyId: nextEnemyId++
				}));
			}

			if (screenWipeCountdown !== null)
				screenWipeCountdown--;

			return {
				enemies: enemies,
				nextEnemyId: nextEnemyId,
				newRngSeed: rng.getSeed()
			};
		};

		let getHitboxes = function () {
			return null;
		};

		let getDamageboxes = function () {
			return null;
		};

		let render = function (displayOutput: IDisplayOutput) {
		};

		let getSnapshot = function (thisObj: IEnemy) {
			return getEnemy(xMibi, attackCooldown, screenWipeCountdown, difficulty, enemyId);
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		return {
			getSnapshot,
			enemyId,
			isBullet: false,
			isBackground: true,
			processFrame,
			getHitboxes,
			getDamageboxes,
			onCollideWithPlayer: function () { return true; },
			onCollideWithPlayerBullet: function () { return false; },
			onScreenWipe,
			render
		};
	};

	return {
		getEnemy: function ({ xMibi, difficulty, enemyId }: { xMibi: number, difficulty: Difficulty, enemyId: number }): IEnemy {

			return getEnemy(xMibi, null, null, difficulty, enemyId);
		}
	};
})());
