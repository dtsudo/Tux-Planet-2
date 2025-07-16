
let TilemapLevelInfo_Level3 = {
	getLevel3TilemapLevelInfo: function (): TilemapLevelInfo {
		let xVelocity = -900;

		let getXVelocityForEnemiesInMibipixelsPerFrame = function (): number {
			return xVelocity;
		};

		let hasReachedEndOfMap = function (xOffsetInMibipixels: number, widthInTiles: number): boolean {
			let finalXOffset = -1024 * (widthInTiles * 48 - GlobalConstants.WINDOW_WIDTH);

			return xOffsetInMibipixels <= (finalXOffset + 48 * 1024 * 8);
		};

		let getNewXOffsetInMibipixels = function (currentXOffsetInMibipixels: number, widthInTiles: number, bossFrameCounter: number | null): number {
			let newXOffset = currentXOffsetInMibipixels + xVelocity;

			let finalXOffset = -1024 * (widthInTiles * 48 - GlobalConstants.WINDOW_WIDTH);

			if (newXOffset < finalXOffset + 48 * 1024 * 8)
				newXOffset = finalXOffset + 48 * 1024 * 8;

			return newXOffset;
		};

		let getDarkenBackgroundAlpha = function (bossFrameCounter: number): number {
			let alpha = Math.floor(bossFrameCounter * 5 / 2);
			if (alpha > 215)
				alpha = 215;

			return alpha;
		};

		return {
			getXVelocityForEnemiesInMibipixelsPerFrame,
			hasReachedEndOfMap,
			getNewXOffsetInMibipixels,
			getDarkenBackgroundAlpha
		};
	}
};
