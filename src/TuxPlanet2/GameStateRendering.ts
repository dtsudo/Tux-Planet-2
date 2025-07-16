
let GameStateRendering = {
	render: function (gameState: GameState, displayOutput: IDisplayOutput, renderKonqiHitbox: boolean, debug_renderDamageboxes: boolean, debug_renderHitboxes: boolean): void {

		let screenShakeDisplayOutput: IDisplayOutput;
		if (gameState.screenShakeFrameCounter !== null) {
			let xOffset = Math.floor(DTMath.sineScaled(gameState.screenShakeFrameCounter * 128 * 15) * (GameStateProcessing.SCREEN_SHAKE_DURATION - gameState.screenShakeFrameCounter) / (50 * GameStateProcessing.SCREEN_SHAKE_DURATION));
			screenShakeDisplayOutput = TranslatedDisplayOutput.getTranslatedDisplayOutput(displayOutput, xOffset, 0);
		} else {
			screenShakeDisplayOutput = displayOutput;
		}

		gameState.background.render(screenShakeDisplayOutput);

		gameState.tilemap.renderMidgroundAndBackground(screenShakeDisplayOutput);

		let backgroundEnemies: IEnemy[] = [];
		let normalEnemies: IEnemy[] = [];
		let bulletEnemies: IEnemy[] = [];
		let inFrontOfForegroundEnemies: IEnemy[] = [];

		for (let enemy of gameState.enemies) {
			if (enemy.isInFrontOfForeground === true)
				inFrontOfForegroundEnemies.push(enemy);
			else if (enemy.isBullet)
				bulletEnemies.push(enemy);
			else if (enemy.isBackground)
				backgroundEnemies.push(enemy);
			else
				normalEnemies.push(enemy);
		}

		for (let enemy of backgroundEnemies) {
			enemy.render(screenShakeDisplayOutput);
		}

		if (gameState.playerState.isDeadFrameCount === null) {
			let konqiSpriteNum = Math.floor(gameState.frameCount / 24) % 6;

			screenShakeDisplayOutput.drawImageRotatedClockwise(
				gameState.debug_isInvulnerable ? GameImage.DarkKonqi : GameImage.KonqiAir,
				32 * konqiSpriteNum,
				128,
				32,
				32,
				(gameState.playerState.xMibi >> 10) - 56,
				(gameState.playerState.yMibi >> 10) - 48,
				0,
				128 * 3);

			if (renderKonqiHitbox)
				screenShakeDisplayOutput.drawRectangle(
					(gameState.playerState.xMibi >> 10) - 2,
					(gameState.playerState.yMibi >> 10) - 2,
					5,
					5,
					white,
					true);
		} else {
			let konqiSpriteNum = Math.floor(gameState.frameCount / 24) % 2;

			let yPositionOffset = 15000 * gameState.playerState.isDeadFrameCount - 250 * gameState.playerState.isDeadFrameCount * gameState.playerState.isDeadFrameCount;

			screenShakeDisplayOutput.drawImageRotatedClockwise(
				GameImage.KonqiAir,
				128 + 32 * konqiSpriteNum,
				32,
				32,
				32,
				(gameState.playerState.xMibi >> 10) - 56,
				((gameState.playerState.yMibi + yPositionOffset) >> 10) - 48,
				0,
				128 * 3);
		}

		for (let playerBullet of gameState.playerBulletState.playerBullets) {
			let bulletSpriteNum = Math.floor((gameState.frameCount + playerBullet.animationOffset) / 8) % 6;

			let imageX = (bulletSpriteNum % 3) * 8;
			let imageY = bulletSpriteNum <= 2 ? 0 : 8;

			screenShakeDisplayOutput.drawImageRotatedClockwise(
				GameImage.TinyFlame,
				imageX,
				imageY,
				8,
				8,
				(playerBullet.xMibi >> 10) - 3 * 4,
				(playerBullet.yMibi >> 10) - 3 * 4,
				playerBullet.displayRotationScaled,
				128 * 3);
		}

		for (let enemy of normalEnemies) {
			enemy.render(screenShakeDisplayOutput);
		}

		for (let enemy of bulletEnemies) {
			enemy.render(screenShakeDisplayOutput);
		}

		if (debug_renderDamageboxes) {
			for (let enemy of gameState.enemies) {
				let damageboxes: Hitbox[] | null = enemy.getDamageboxes();

				if (damageboxes !== null) {
					for (let damagebox of damageboxes) {
						screenShakeDisplayOutput.drawRectangle(
							damagebox.xMibi >> 10,
							damagebox.yMibi >> 10,
							damagebox.widthMibi >> 10,
							damagebox.heightMibi >> 10,
							{ r: 255, g: 0, b: 0, alpha: 200 },
							true);
					}
				}
			}
		}

		if (debug_renderHitboxes) {
			for (let enemy of gameState.enemies) {
				let hitboxes: Hitbox[] | null = enemy.getHitboxes();

				if (hitboxes !== null) {
					for (let hitbox of hitboxes) {
						screenShakeDisplayOutput.drawRectangle(
							hitbox.xMibi >> 10,
							hitbox.yMibi >> 10,
							hitbox.widthMibi >> 10,
							hitbox.heightMibi >> 10,
							{ r: 255, g: 0, b: 0, alpha: 200 },
							true);
					}
				}
			}
		}

		gameState.tilemap.renderForeground(screenShakeDisplayOutput);

		for (let enemy of inFrontOfForegroundEnemies) {
			enemy.render(screenShakeDisplayOutput);
		}

		gameState.bossHealthDisplay.render(displayOutput);

		if (gameState.cutscene !== null)
			gameState.cutscene.render(screenShakeDisplayOutput);
	}
};
