
let GameEntryFrame = {
	getFirstFrame: function (buildType: BuildType, debugMode: boolean): IFrame {

		let versionInfo: Version = VersionInfo.getCurrentVersion();

		if (versionInfo.version === "1.03")
			SavedDataMigration_ToV1_03.migrateAllDataFromOlderVersionsToV1_03IfNeeded();
		else
			throw new Error("Unrecognized version");

		let globalState: GlobalState = {
			buildType: buildType,
			allowSavingReplays: buildType !== BuildType.Electron,
			debugMode: debugMode,
			saveAndLoadData: SaveAndLoadDataUtil.getSaveAndLoadData()
		};

		return InitialLoadingScreenFrame.getFrame(globalState);
	}
};
