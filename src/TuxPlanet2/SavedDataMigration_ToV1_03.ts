
let SavedDataMigration_ToV1_03 = {
	migrateAllDataFromOlderVersionsToV1_03IfNeeded: function () {
		SavedDataMigration_ToV1_03.migrateSessionStateDataFromOlderVersionsToV1_03IfNeeded();
		SavedDataMigration_ToV1_03.migrateSoundAndMusicVolumeDataFromOlderVersionsToV1_03IfNeeded();
	},

	migrateSessionStateDataFromOlderVersionsToV1_03IfNeeded: function () {
		/*
			We don't transfer session state data from v1.02 to v1.03
			since v1.02 wasn't widely released.
		*/
	},

	migrateSoundAndMusicVolumeDataFromOlderVersionsToV1_03IfNeeded: function () {
		let versionInfo: Version[] = VersionInfo.getVersionHistory();
		let version1_02: Version = versionInfo.find(x => x.version === "1.02")!;
		let version1_03: Version = versionInfo.find(x => x.version === "1.03")!;

		let fileId: number = GlobalConstants.FILE_ID_FOR_SOUND_AND_MUSIC_VOLUME;

		let v1_03Data: number[] | null = FileIO.fetchData(fileId, version1_03);

		if (v1_03Data !== null)
			return;

		SavedDataMigration_ToV1_02.migrateSoundAndMusicVolumeDataFromOlderVersionsToV1_02IfNeeded();

		let v1_02Data: number[] | null = FileIO.fetchData(fileId, version1_02);

		if (v1_02Data === null)
			return;

		FileIO.persistData(fileId, version1_03, v1_02Data);
	}
};
