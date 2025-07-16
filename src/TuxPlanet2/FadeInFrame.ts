
let FadeInFrame = ((function () {

	let getFrame = function ({ alpha, underlyingFrame }: { alpha: number, underlyingFrame: IFrame }): IFrame {

		let getNextFrame: getNextFrame = function ({ keyboardInput, mouseInput, previousKeyboardInput, previousMouseInput, displayProcessing, soundOutput, musicOutput, thisFrame }) {

			underlyingFrame = underlyingFrame.getNextFrame({
				keyboardInput,
				mouseInput,
				previousKeyboardInput,
				previousMouseInput,
				displayProcessing,
				soundOutput,
				musicOutput,
				thisFrame: underlyingFrame
			});

			alpha -= 3;

			if (alpha <= 0)
				return underlyingFrame;

			return thisFrame;
		};

		let render = function (displayOutput: IDisplayOutput): void {
			underlyingFrame.render(displayOutput);
			displayOutput.drawRectangle(0, 0, GlobalConstants.WINDOW_WIDTH, GlobalConstants.WINDOW_HEIGHT, { r: 0, g: 0, b: 0, alpha: alpha }, true);
		};

		return {
			getNextFrame,
			render,
			getClickUrl: function () { return underlyingFrame.getClickUrl(); },
			getCompletedAchievements: function () { return underlyingFrame.getCompletedAchievements(); }
		};
	};

	return {
		getFrame
	};
})());
