
let Enemy_FireChain = ((function () {

	let getAttackCooldown = function (difficulty: Difficulty): number {
		switch (difficulty) {
			case Difficulty.Easy: return 6;
			case Difficulty.Normal: return 5;
			case Difficulty.Hard: return 3;
		}
	};

	const enum Direction {
		Up,
		Right,
		Down
	}

	let getEnemy = function (
		xMibi: number,
		yMibi: number,
		direction: Direction,
		angleScaled: number,
		fireballs: { xMibi: number, yMibi: number, frameCounter: number }[] | null,
		attackCooldown: number | null,
		attackAngleScaled: number | null,
		screenWipeCountdown: number | null,
		difficulty: Difficulty,
		enemyId: number): IEnemy {

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, difficulty, playerState, tilemap, soundOutput }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			let x = xMibi >> 10;
			let y = yMibi >> 10;

			if (direction === Direction.Down && y < -110)
				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};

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

			angleScaled += 2445;
			if (angleScaled >= 360 * 128)
				angleScaled -= 360 * 128;

			xMibi += tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();

			switch (direction) {
				case Direction.Up:
					yMibi += 4608;
					if (tilemap.isSolid(xMibi, yMibi + 1024 * 16 * 3 * 2))
						direction = Direction.Right;
					break;
				case Direction.Right:
					xMibi += 4608;
					if (tilemap.isSolid(xMibi + 1024 * 16 * 3 * 2, yMibi))
						direction = Direction.Down;
					break;
				case Direction.Down:
					yMibi -= 4608;
					break;
			}

			if (fireballs === null) {
				fireballs = [];
				for (let i = 0; i < 5; i++) {
					fireballs.push({ xMibi: 0, yMibi: 0, frameCounter: rng.nextInt(100) });
				}
			}

			for (let i = 0; i < 5; i++) {
				fireballs[i].frameCounter++;
				fireballs[i].xMibi = xMibi + i * (8 * 3) * DTMath.cosineScaled(angleScaled - i * 6518);
				fireballs[i].yMibi = yMibi - i * (8 * 3) * DTMath.sineScaled(angleScaled - i * 6518);
			}

			let enemies = [thisObj];

			if (attackCooldown === null)
				attackCooldown = rng.nextInt(getAttackCooldown(difficulty));

			attackCooldown--;
			if (attackCooldown <= 0 && screenWipeCountdown === null) {
				attackCooldown = getAttackCooldown(difficulty);

				let increment: number;
				let numBullets: number;

				switch (difficulty) {
					case Difficulty.Easy:
						increment = 3000;
						numBullets = 2;
						break;
					case Difficulty.Normal:
						increment = 2500;
						numBullets = 3;
						break;
					case Difficulty.Hard:
						increment = 1500;
						numBullets = 3;
						break;
				}
				
				let delta = Math.floor(360 * 128 / numBullets);

				if (attackAngleScaled === null)
					attackAngleScaled = rng.nextInt(360 * 128);

				attackAngleScaled += increment;
				
				if (attackAngleScaled >= 360 * 128)
					attackAngleScaled -= 360 * 128;

				for (let i = 0; i < numBullets; i++) {
					enemies.push(Enemy_Bullet_TinyFlameBlue.getEnemy({
						xMibi: xMibi,
						yMibi: yMibi,
						speed: 1400,
						angleScaled: attackAngleScaled + delta * i,
						xVelocityOffsetInMibipixelsPerFrame: tilemap.getXVelocityForEnemiesInMibipixelsPerFrame(),
						hasCollisionWithTilemap: true,
						enemyId: nextEnemyId++
					}));
				}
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
			if (fireballs === null)
				return null;

			let returnVal = [];

			for (let fireball of fireballs) {
				returnVal.push({
					xMibi: fireball.xMibi - 3 * 3 * 1024,
					yMibi: fireball.yMibi - 3 * 3 * 1024,
					widthMibi: 3 * 6 * 1024,
					heightMibi: 3 * 6 * 1024
				});
			}

			return returnVal;
		};

		let getDamageboxes = function () {
			return null;
		};

		let render = function (displayOutput: IDisplayOutput) {

			if (fireballs === null)
				return;

			for (let fireball of fireballs) {
				let spriteNum = Math.floor(fireball.frameCounter / 8) % 4;

				displayOutput.drawImageRotatedClockwise(
					GameImage.Fireball,
					spriteNum * 8,
					0,
					8,
					8,
					(fireball.xMibi >> 10) - 3 * 4,
					(fireball.yMibi >> 10) - 3 * 4,
					0,
					128 * 3);
			}
		};

		let getSnapshot = function (thisObj: IEnemy) {
			let fireballsCopy;
			if (fireballs !== null)
				fireballsCopy = fireballs.map(fireball => ({ xMibi: fireball.xMibi, yMibi: fireball.yMibi, frameCounter: fireball.frameCounter }));
			else
				fireballsCopy = null;

			return getEnemy(xMibi, yMibi, direction, angleScaled, fireballsCopy, attackCooldown, attackAngleScaled, screenWipeCountdown, difficulty, enemyId);
		};

		let onScreenWipe = function (countdown: number) {
			screenWipeCountdown = countdown;
		};

		return {
			getSnapshot,
			enemyId,
			isBullet: false,
			isBackground: false,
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
		getEnemy: function ({ xMibi, angleScaled, difficulty, enemyId }: { xMibi: number, angleScaled: number, difficulty: Difficulty, enemyId: number }): IEnemy {

			angleScaled = DTMath.normalizeDegreesScaled(angleScaled);

			return getEnemy(xMibi, -110 * 1024, Direction.Up, angleScaled, null, null, null, null, difficulty, enemyId);
		}
	};
})());
