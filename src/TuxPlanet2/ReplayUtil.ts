
let ReplayUtil = ((function () {

	let generateReplayFromFrameInputHistory = function ({ frameInputHistory, level, difficulty, replayId }: { frameInputHistory: FrameInputHistory, level: Level, difficulty: Difficulty, replayId: number }): Replay {

		let reversedFrameInputs: FrameInput[] = [];

		while (true) {
			reversedFrameInputs.push(frameInputHistory.frameInput);
			if (frameInputHistory.previousFrameInputs === null)
				break;
			frameInputHistory = frameInputHistory.previousFrameInputs;
		}

		return {
			replayId: replayId,
			frameInputs: [...reversedFrameInputs].reverse(),
			level: level,
			difficulty: difficulty
		};
	};

	let generateFrameInputHistoryFromReplay = function (replay: Replay): FrameInputHistory {

		let frameInputHistory: FrameInputHistory | null = null;

		let index = 0;

		for (let frameInput of replay.frameInputs) {
			frameInputHistory = {
				frameInput: frameInput,
				index: index++,
				previousFrameInputs: frameInputHistory
			};
		}

		return frameInputHistory!;
	};

	let serializeFrameInputsToIntList = function (frameInputs: FrameInput[]): number[] {

		if (frameInputs.length === 0)
			return [];

		let array: boolean[] = [];

		for (let frameInput of frameInputs)
			array.push(frameInput.up);

		for (let frameInput of frameInputs)
			array.push(frameInput.down);

		for (let frameInput of frameInputs)
			array.push(frameInput.left);

		for (let frameInput of frameInputs)
			array.push(frameInput.right);

		for (let frameInput of frameInputs)
			array.push(frameInput.shoot);

		for (let frameInput of frameInputs)
			array.push(frameInput.continueDialogue);

		for (let frameInput of frameInputs)
			array.push(frameInput.debug_toggleInvulnerability);

		let output: number[] = [];

		output.push(array.length);
		output.push(array[0] ? 1 : 0);

		for (let i = 1; i < array.length; i++) {
			if (array[i] !== array[i - 1])
				output.push(i);
		}

		return output;
	};

	let serializeReplay = function (replay: Replay): number[] {
		let byteListBuilder = ByteListUtil.getByteListBuilder();

		byteListBuilder.addInt(replay.replayId);

		let levelId: number = LevelUtil.getLevelIdFromLevel(replay.level);
		byteListBuilder.addInt(levelId);

		let difficultyId: number = DifficultyUtil.getDifficultyIdFromDifficulty(replay.difficulty);
		byteListBuilder.addInt(difficultyId);

		let frameInputIntList: number[] = serializeFrameInputsToIntList(replay.frameInputs);
		byteListBuilder.addIntList(frameInputIntList);

		return byteListBuilder.toByteList();
	};

	let deserializeIntListToFrameInputs = function (intList: number[]): FrameInput[] {

		if (intList.length === 0)
			return [];

		let array: boolean[] = [];

		let shouldBeTrue = intList[1] === 1;

		for (let i = 2; i < intList.length; i++) {
			let index = intList[i];

			while (array.length < index) {
				array.push(shouldBeTrue);
			}

			shouldBeTrue = !shouldBeTrue;
		}

		let length = intList[0];

		while (array.length < length)
			array.push(shouldBeTrue);

		let numberOfFrameInputs = length / 7;

		let output: FrameInput[] = [];

		for (let i = 0; i < numberOfFrameInputs; i++) {
			output.push({
				up: array[i],
				down: array[i + numberOfFrameInputs],
				left: array[i + 2 * numberOfFrameInputs],
				right: array[i + 3 * numberOfFrameInputs],
				shoot: array[i + 4 * numberOfFrameInputs],
				continueDialogue: array[i + 5 * numberOfFrameInputs],
				debug_toggleInvulnerability: array[i + 6 * numberOfFrameInputs]
			});
		}

		return output;
	};

	let deserializeReplay = function (serializedReplay: number[]): Replay {

		let byteListIterator = ByteListUtil.getByteListIterator(serializedReplay);

		let replayId: number = byteListIterator.popInt();

		let levelId: number = byteListIterator.popInt();

		let difficultyId: number = byteListIterator.popInt();

		let frameInputIntList: number[] = byteListIterator.popIntList();

		if (byteListIterator.hasNextByte())
			throw new Error("Invalid serializedReplay");

		return {
			replayId: replayId,
			frameInputs: deserializeIntListToFrameInputs(frameInputIntList),
			level: LevelUtil.getLevelFromLevelId(levelId),
			difficulty: DifficultyUtil.getDifficultyFromDifficultyId(difficultyId)
		};

	};

	return {
		generateReplayFromFrameInputHistory,
		generateFrameInputHistoryFromReplay,
		serializeReplay,
		deserializeReplay
	};
})());
