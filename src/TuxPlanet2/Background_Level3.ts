
let Background_Level3 = {
	getBackground: function (): IBackground {

		let getSnapshot = function (thisObj: IBackground): IBackground {
			return thisObj;
		};

		let render = function (displayOutput: IDisplayOutput) {
			displayOutput.drawImageRotatedClockwise(
				GameImage.Ocean,
				0,
				0,
				480,
				240,
				0,
				0,
				0,
				128 * 3);
		};

		return {
			getSnapshot,
			processFrame: function () { },
			startBoss: function () { },
			render
		};
	}
};
