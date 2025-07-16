
type Version = {
	version: string,
	alphanumericVersionGuid: string
};

let VersionInfo: { getVersionHistory: () => Version[], getCurrentVersion: () => Version } = {} as any;

VersionInfo.getVersionHistory = function (): Version[] {
	"use strict";

	return [
		{ version: "1.00", alphanumericVersionGuid: "ad3452c3176b8ec393baa35ec5ec3fd1" },
		{ version: "1.01", alphanumericVersionGuid: "31b51b385e7956afbd7b44334dcd3317" },
		{ version: "1.02", alphanumericVersionGuid: "e30afc174acd4750a8d83a1f4d90d15d" },
		{ version: "1.03", alphanumericVersionGuid: "da2e51ccbe2036cbbc7616ec6d8df412" }
	];
};

VersionInfo.getCurrentVersion = function (): Version {
	"use strict";

	let versionHistory = VersionInfo.getVersionHistory();
	return versionHistory[versionHistory.length - 1];
};

