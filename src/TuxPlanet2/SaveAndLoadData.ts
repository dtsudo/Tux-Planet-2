
type SaveAndLoadData = {
	saveAllData: (sessionState: SessionState, soundVolume: number, musicVolume: number) => void,
	saveSessionState: (sessionState: SessionState) => void,
	saveSoundAndMusicVolume: (soundVolume: number, musicVolume: number) => void,
	loadSessionState: (sessionState: SessionState) => void,
	loadSoundVolume: () => number | null,
	loadMusicVolume: () => number | null
};

let SaveAndLoadDataUtil = {
	getSaveAndLoadData: function (): SaveAndLoadData {
		let savedSoundVolume: number | null = null;
		let savedMusicVolume: number | null = null;
		let savedSessionStateWithoutReplayCollection: number[] | null = null;
		let savedNextReplayId: number | null = null;
		let savedReplayIds: number[] | null = null;

		let saveSessionState = function (sessionState: SessionState) {
			saveSessionStateWithoutReplayCollection(sessionState);

			let replayIds: number[] = sessionState.replayCollection.replays.map(replay => replay.replayId);

			if (savedNextReplayId !== null && savedNextReplayId === sessionState.replayCollection.nextReplayId && savedReplayIds !== null) {
				if (savedReplayIds.length === replayIds.length) {
					let isEqual = true;
					for (let i = 0; i < savedReplayIds.length; i++) {
						if (savedReplayIds[i] !== replayIds[i]) {
							isEqual = false;
							break;
						}
					}

					if (isEqual)
						return;
				}
			}

			savedNextReplayId = sessionState.replayCollection.nextReplayId;
			savedReplayIds = [...replayIds];

			let serializedReplayCollection: number[] = SessionStateUtil.serializeReplayCollection(sessionState);

			let version = VersionInfo.getCurrentVersion();
			FileIO.persistData(GlobalConstants.FILE_ID_FOR_REPLAY_COLLECTION, version, serializedReplayCollection);
		};

		let saveSessionStateWithoutReplayCollection = function (sessionState: SessionState) {
			let serializedSessionStateWithoutReplayCollection: number[] = SessionStateUtil.serializeSessionStateWithoutReplayCollection(sessionState);

			if (savedSessionStateWithoutReplayCollection !== null) {
				if (savedSessionStateWithoutReplayCollection.length === serializedSessionStateWithoutReplayCollection.length) {
					let isEqual = true;
					for (let i = 0; i < savedSessionStateWithoutReplayCollection.length; i++) {
						if (savedSessionStateWithoutReplayCollection[i] !== serializedSessionStateWithoutReplayCollection[i]) {
							isEqual = false;
							break;
						}
					}

					if (isEqual)
						return;
				}
			}

			savedSessionStateWithoutReplayCollection = serializedSessionStateWithoutReplayCollection;

			let version = VersionInfo.getCurrentVersion();
			FileIO.persistData(GlobalConstants.FILE_ID_FOR_SESSION_STATE_WITHOUT_REPLAY_COLLECTION, version, serializedSessionStateWithoutReplayCollection);
		};

		let saveSoundAndMusicVolume = function (soundVolume: number, musicVolume: number) {
			if (savedSoundVolume !== null && savedMusicVolume !== null && savedSoundVolume === soundVolume && savedMusicVolume === musicVolume)
				return;

			savedSoundVolume = soundVolume;
			savedMusicVolume = musicVolume;

			let version = VersionInfo.getCurrentVersion();
			let byteList = [soundVolume, musicVolume];
			FileIO.persistData(GlobalConstants.FILE_ID_FOR_SOUND_AND_MUSIC_VOLUME, version, byteList);
		};

		let saveAllData = function (sessionState: SessionState, soundVolume: number, musicVolume: number): void {
			saveSessionState(sessionState);
			saveSoundAndMusicVolume(soundVolume, musicVolume);
		};

		let loadSessionState = function (sessionState: SessionState): void {
			let version = VersionInfo.getCurrentVersion();
			let serializedSessionStateWithoutReplayCollection: number[] | null = FileIO.fetchData(GlobalConstants.FILE_ID_FOR_SESSION_STATE_WITHOUT_REPLAY_COLLECTION, version);

			if (serializedSessionStateWithoutReplayCollection === null)
				return;

			SessionStateUtil.deserializeSessionStateWithoutReplayCollection(serializedSessionStateWithoutReplayCollection, sessionState);

			let serializedReplayCollection: number[] | null = FileIO.fetchData(GlobalConstants.FILE_ID_FOR_REPLAY_COLLECTION, version);

			if (serializedReplayCollection !== null)
				SessionStateUtil.deserializeReplayCollection(serializedReplayCollection, sessionState);
		};

		let loadSoundVolume = function (): number | null {
			let version = VersionInfo.getCurrentVersion();
			let data: number[] | null = FileIO.fetchData(GlobalConstants.FILE_ID_FOR_SOUND_AND_MUSIC_VOLUME, version);

			if (data === null)
				return null;

			if (data.length === 0)
				return null;

			let soundVolume = data[0];

			if (soundVolume < 0 || soundVolume > 100)
				return null;

			return soundVolume;
		};

		let loadMusicVolume = function (): number | null {
			let version = VersionInfo.getCurrentVersion();
			let data: number[] | null = FileIO.fetchData(GlobalConstants.FILE_ID_FOR_SOUND_AND_MUSIC_VOLUME, version);

			if (data === null)
				return null;

			if (data.length <= 1)
				return null;

			let musicVolume = data[1];

			if (musicVolume < 0 || musicVolume > 100)
				return null;

			return musicVolume;
		};

		return {
			saveAllData,
			saveSessionState,
			saveSoundAndMusicVolume,
			loadSessionState,
			loadSoundVolume,
			loadMusicVolume
		};
	}
};
