
let Enemy_LargeFireChain_EasyNormal = ((function () {

	let getAttackCooldown = function (difficulty: Difficulty): number {
		switch (difficulty) {
			case Difficulty.Easy: return 15;
			case Difficulty.Normal: return 7;
			case Difficulty.Hard: return 7;
		}
	};

	let getEnemy = function (
		xMibi: number,
		yMibi: number,
		angleScaled: number,
		shouldRotateClockwise: boolean,
		fireballs: { xMibi: number, yMibi: number, radius: number, angleScaledOffset: number, frameCounter: number }[] | null,
		attackCooldown: number | null,
		screenWipeCountdown: number | null,
		difficulty: Difficulty,
		enemyId: number): IEnemy {

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, difficulty, playerState, tilemap, soundOutput }) {

			let rng = DTDeterministicRandomUtil.getRandom(rngSeed);

			xMibi += tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();

			let x = xMibi >> 10;
			let y = yMibi >> 10;

			if (x < -1000)
				return {
					enemies: [],
					nextEnemyId: nextEnemyId,
					newRngSeed: rng.getSeed()
				};

			if (screenWipeCountdown !== null)
				screenWipeCountdown--;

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

			if (shouldRotateClockwise) {
				angleScaled -= 61;
				if (angleScaled < 0)
					angleScaled += 360 * 128;
			} else {
				angleScaled += 61;
				if (angleScaled >= 360 * 128)
					angleScaled -= 360 * 128;
			}

			let numFireballRows = difficulty === Difficulty.Easy ? 3 : 5;

			let numFireballsPerRow = 20;

			if (fireballs === null) {
				fireballs = [];

				let angleScaledIncrement = Math.floor(360 * 128 / numFireballRows);

				for (let i = 0; i < numFireballsPerRow; i++) {
					for (let j = 0; j < (i === 0 ? 1 : numFireballRows); j++) {
						fireballs.push({
							xMibi: 0,
							yMibi: 0,
							radius: i * (8 * 3),
							angleScaledOffset: j * angleScaledIncrement + (shouldRotateClockwise ? 1 : -1) * i * 163,
							frameCounter: rng.nextInt(100)
						});
					}
				}
			}

			for (let fireball of fireballs) {
				fireball.frameCounter++;
				fireball.xMibi = xMibi + fireball.radius * DTMath.cosineScaled(angleScaled + fireball.angleScaledOffset);
				fireball.yMibi = yMibi + fireball.radius * DTMath.sineScaled(angleScaled + fireball.angleScaledOffset);
			}

			let enemies = [thisObj];

			if (attackCooldown === null)
				attackCooldown = rng.nextInt(getAttackCooldown(difficulty));

			attackCooldown--;
			if (attackCooldown <= 0 && screenWipeCountdown === null) {
				attackCooldown = getAttackCooldown(difficulty);

				enemies.push(Enemy_Bullet_TinyFlameBlue.getEnemy({
					xMibi: xMibi,
					yMibi: yMibi,
					speed: 1200 + rng.nextInt(3600),
					angleScaled: rng.nextInt(360 * 128),
					xVelocityOffsetInMibipixelsPerFrame: tilemap.getXVelocityForEnemiesInMibipixelsPerFrame(),
					hasCollisionWithTilemap: true,
					enemyId: nextEnemyId++
				}));
			}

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
					xMibi: fireball.xMibi - 3 * 4 * 1024,
					yMibi: fireball.yMibi - 3 * 4 * 1024,
					widthMibi: 3 * 8 * 1024,
					heightMibi: 3 * 8 * 1024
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
				fireballsCopy = fireballs.map(fireball => ({ xMibi: fireball.xMibi, yMibi: fireball.yMibi, radius: fireball.radius, angleScaledOffset: fireball.angleScaledOffset, frameCounter: fireball.frameCounter }));
			else
				fireballsCopy = null;

			return getEnemy(xMibi, yMibi, angleScaled, shouldRotateClockwise, fireballsCopy, attackCooldown, screenWipeCountdown, difficulty, enemyId);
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
		getEnemy: function ({
				xMibi,
				yMibi,
				angleScaled,
				shouldRotateClockwise,
				difficulty,
				enemyId
			}: {
				xMibi: number,
				yMibi: number,
				angleScaled: number,
				shouldRotateClockwise: boolean,
				difficulty: Difficulty,
				enemyId: number
			}): IEnemy {

			angleScaled = DTMath.normalizeDegreesScaled(angleScaled);

			return getEnemy(xMibi, yMibi, angleScaled, shouldRotateClockwise, null, null, null, difficulty, enemyId);
		}
	};
})());
