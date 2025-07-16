
type ReplayCollection = {
	nextReplayId: number,
	replays: Replay[]
}

let ReplayCollectionUtil = {
	serializeReplayCollection: function (replayCollection: ReplayCollection): number[] {

		let byteListBuilder = ByteListUtil.getByteListBuilder();

		byteListBuilder.addInt(replayCollection.nextReplayId);
		byteListBuilder.addInt(replayCollection.replays.length);

		for (let replay of replayCollection.replays) {
			let serializedReplay: number[] = ReplayUtil.serializeReplay(replay);
			byteListBuilder.addByteList(serializedReplay);
		}

		return byteListBuilder.toByteList();
	},

	deserializeReplayCollection: function (serializedReplayCollection: number[]): ReplayCollection {

		let byteListIterator = ByteListUtil.getByteListIterator(serializedReplayCollection);

		let nextReplayId = byteListIterator.popInt();
		let length = byteListIterator.popInt();

		let replays: Replay[] = [];

		for (let i = 0; i < length; i++) {
			let serializedReplay: number[] = byteListIterator.popByteList();
			let replay: Replay = ReplayUtil.deserializeReplay(serializedReplay);

			replays.push(replay);
		}

		if (byteListIterator.hasNextByte())
			throw new Error("Invalid serializedReplayCollection");

		return {
			nextReplayId: nextReplayId,
			replays: replays
		};
	}
};
