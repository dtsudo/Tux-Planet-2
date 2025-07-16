
const enum EnemySawbladeDirection {
	Down,
	Up,
	Left,
	Right
}

let Enemy_Sawblade = ((function () {

	let getAttackCooldown = function (difficulty: Difficulty): number {
		switch (difficulty) {
			case Difficulty.Easy: return 170;
			case Difficulty.Normal: return 125;
			case Difficulty.Hard: return 85;
		}
	};

	let getEnemy = function (
			xMibi: number,
			yMibi: number,
			speedInMibipixelsPerFrame: number,
			direction: EnemySawbladeDirection,
			movementLowerBound: number,
			movementUpperBound: number,
			attackCooldown: number | null,
			frameCounter: number,
			screenWipeCountdown: number | null,
			enemyId: number): IEnemy {

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, difficulty, playerState, tilemap, soundOutput }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			let x = xMibi >> 10;
			if ((direction === EnemySawbladeDirection.Down || direction === EnemySawbladeDirection.Up) && x < -50
					||
				(direction === EnemySawbladeDirection.Left || direction === EnemySawbladeDirection.Right) && movementUpperBound < -50 * 1024) {

				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};
			}

			if (screenWipeCountdown !== null && screenWipeCountdown <= 0) {
				let explode = Enemy_Background_Explode.getEnemy({
					xMibi: xMibi,
					yMibi: yMibi,
					displayAngleScaled: rng.nextInt(4) * (90 * 128),
					scalingFactorScaled: 128 * 3,
					renderOnTop: false,
					enemyId: nextEnemyId++
				});
				return {
					enemies: [explode],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};
			}

			xMibi += tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();

			if (direction === EnemySawbladeDirection.Left || direction === EnemySawbladeDirection.Right) {
				movementLowerBound += tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();
				movementUpperBound += tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();
			}

			switch (direction) {
				case EnemySawbladeDirection.Down:
					yMibi -= speedInMibipixelsPerFrame;
					if (yMibi <= movementLowerBound) {
						yMibi = movementLowerBound;
						direction = EnemySawbladeDirection.Up;
					}
					break;
				case EnemySawbladeDirection.Up:
					yMibi += speedInMibipixelsPerFrame;
					if (yMibi >= movementUpperBound) {
						yMibi = movementUpperBound;
						direction = EnemySawbladeDirection.Down;
					}
					break;
				case EnemySawbladeDirection.Left:
					xMibi -= speedInMibipixelsPerFrame;
					if (xMibi <= movementLowerBound) {
						xMibi = movementLowerBound;
						direction = EnemySawbladeDirection.Right;
					}
					break;
				case EnemySawbladeDirection.Right:
					xMibi += speedInMibipixelsPerFrame;
					if (xMibi >= movementUpperBound) {
						xMibi = movementUpperBound;
						direction = EnemySawbladeDirection.Left;
					}
					break;
			}

			let enemies = [thisObj];

			if (attackCooldown === null)
				attackCooldown = rng.nextInt(getAttackCooldown(difficulty));

			attackCooldown--;
			if (attackCooldown <= 0 && screenWipeCountdown === null) {
				attackCooldown = getAttackCooldown(difficulty);

				soundOutput.playSound(GameSound.EnemyShoot, 100);

				let numBullets: number;

				switch (difficulty) {
					case Difficulty.Easy:
						numBullets = 3;
						break;
					case Difficulty.Normal:
						numBullets = 5;
						break;
					case Difficulty.Hard:
						numBullets = 7;
						break;
				}

				let increment = Math.floor(360 * 128 / numBullets);

				let angleScaled = rng.nextInt(increment);

				for (let i = 0; i < numBullets; i++) {
					enemies.push(Enemy_Bullet_Coin.getEnemy({
						xMibi: xMibi,
						yMibi: yMibi,
						speedInMibipixelsPerFrame: 1024,
						angleScaled: angleScaled,
						enemyId: nextEnemyId++
					}));
					angleScaled += increment;
				}
			}

			if (screenWipeCountdown !== null)
				screenWipeCountdown--;

			frameCounter++;

			return {
				enemies: enemies,
				nextEnemyId: nextEnemyId,
				newRngSeed: rng.getSeed()
			};
		};

		let getHitboxes = function () {
			return [{
				xMibi: xMibi - 3 * 7 * 1024,
				yMibi: yMibi - 3 * 7 * 1024,
				widthMibi: 3 * 14 * 1024,
				heightMibi: 3 * 14 * 1024
			}];
		};

		let render = function (displayOutput: IDisplayOutput) {
			let spriteNum = Math.floor(frameCounter / 4) % 4;

			displayOutput.drawImageRotatedClockwise(
				GameImage.Sawblade,
				spriteNum * 16,
				0,
				16,
				16,
				(xMibi >> 10) - 3 * 8,
				(yMibi >> 10) - 3 * 8,
				0,
				128 * 3);
		};

		let getSnapshot = function (thisObj: IEnemy) {
			return getEnemy(xMibi, yMibi, speedInMibipixelsPerFrame, direction, movementLowerBound, movementUpperBound, attackCooldown, frameCounter, screenWipeCountdown, enemyId);
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		return {
			getSnapshot,
			isBullet: false,
			isBackground: false,
			processFrame,
			getHitboxes,
			getDamageboxes: function () { return null; },
			onCollideWithPlayer: function () { return true; },
			onCollideWithPlayerBullet: function () { return true; },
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
				direction,
				movementLowerBound,
				movementUpperBound,
				difficulty,
				enemyId
			}: {
				xMibi: number,
				yMibi: number,
				speedInMibipixelsPerFrame: number,
				direction: EnemySawbladeDirection,
				movementLowerBound: number,
				movementUpperBound: number,
				difficulty: Difficulty,
				enemyId: number
			}): IEnemy {

			return getEnemy(xMibi, yMibi, speedInMibipixelsPerFrame, direction, movementLowerBound, movementUpperBound, null, 0, null, enemyId);
		}
	};
})());
