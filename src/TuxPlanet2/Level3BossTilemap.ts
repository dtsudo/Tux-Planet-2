
let Level3BossTilemap = ((function () {

	let getTilemap = function (
			frameCounter: number,
			underlyingTilemap: Tilemap): Tilemap {

		let getSnapshot = function (thisObj: Tilemap): Tilemap {
			return getTilemap(frameCounter, underlyingTilemap.getSnapshot(underlyingTilemap));
		};

		let isSolid = function (xMibi: number, yMibi: number): boolean {
			if (underlyingTilemap.isSolid(xMibi, yMibi))
				return true;

			if (xMibi <= 1024 * (GlobalConstants.WINDOW_WIDTH - 960))
				return true;

			if (xMibi >= 1024 * (GlobalConstants.WINDOW_WIDTH - 48))
				return true;

			return false;
		};

		let processFrame = function () {
			underlyingTilemap.processFrame();

			frameCounter++;
		};

		let renderForeground = function (displayOutput: IDisplayOutput) {

			let numAnimationFrames = 25;

			let frameCounterCapped = frameCounter > numAnimationFrames ? numAnimationFrames : frameCounter;

			let bottomDoorYMibi = Math.floor(96 * 1024 * frameCounterCapped / numAnimationFrames);
			let topDoorYMibi = Math.floor(96 * 1024 * (numAnimationFrames - frameCounterCapped) / numAnimationFrames) + 192 * 1024;

			displayOutput.drawImageRotatedClockwise(
				GameImage.BossDoor,
				0,
				0,
				16,
				32,
				GlobalConstants.WINDOW_WIDTH - 1008,
				bottomDoorYMibi >> 10,
				0,
				128 * 3);
			displayOutput.drawImageRotatedClockwise(
				GameImage.BossDoor,
				0,
				0,
				16,
				32,
				GlobalConstants.WINDOW_WIDTH - 1008,
				topDoorYMibi >> 10,
				0,
				128 * 3);
			displayOutput.drawImageRotatedClockwise(
				GameImage.BossDoor,
				0,
				0,
				16,
				32,
				GlobalConstants.WINDOW_WIDTH - 48,
				bottomDoorYMibi >> 10,
				0,
				128 * 3);
			displayOutput.drawImageRotatedClockwise(
				GameImage.BossDoor,
				0,
				0,
				16,
				32,
				GlobalConstants.WINDOW_WIDTH - 48,
				topDoorYMibi >> 10,
				0,
				128 * 3);

			underlyingTilemap.renderForeground(displayOutput);
		};

		let renderMidgroundAndBackground = function (displayOutput: IDisplayOutput) {
			underlyingTilemap.renderMidgroundAndBackground(displayOutput);
		};

		return {
			getSnapshot,
			getXVelocityForEnemiesInMibipixelsPerFrame: function () { return underlyingTilemap.getXVelocityForEnemiesInMibipixelsPerFrame(); },
			hasReachedEndOfMap: function () { return true; },
			isSolid,
			isDeadly: function (xMibi: number, yMibi: number): boolean {
				return underlyingTilemap.isDeadly(xMibi, yMibi);
			},
			startBoss: function () { underlyingTilemap.startBoss(); },
			getNewEnemies: function () { return underlyingTilemap.getNewEnemies(); },
			processFrame,
			renderForeground,
			renderMidgroundAndBackground
		};
	};

	return {
		getTilemap: function ({ underlyingTilemap }: { underlyingTilemap: Tilemap }): Tilemap {
			return getTilemap(0, underlyingTilemap);
		}
	};
})());
