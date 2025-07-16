
const enum GameMusic {
	ChiptuneLevel1,
	ChiptuneLevel3,
	ForestTop,
	Level3Theme,
	MainTheme,
	OverworldTheme,
	FortressLoop,
	NolokTalk
}

let GameMusicUtil = {
	getMusic: function (): GameMusic[] {
		return [
			GameMusic.ChiptuneLevel1,
			GameMusic.ChiptuneLevel3,
			GameMusic.ForestTop,
			GameMusic.Level3Theme,
			GameMusic.MainTheme,
			GameMusic.OverworldTheme,
			GameMusic.FortressLoop,
			GameMusic.NolokTalk
		];
	},

	getMusicInfo: function (music: GameMusic): { filename: string, volume: number } {
		switch (music) {
			case GameMusic.ChiptuneLevel1:
				return {
					filename: "JuhaniJunkala/Level1.ogg",
					volume: 0.07
				};
			case GameMusic.ChiptuneLevel3:
				return {
					filename: "JuhaniJunkala/Level3.ogg",
					volume: 0.07
				};
			case GameMusic.ForestTop:
				return {
					filename: "SpringSpring/ForestTop.ogg",
					volume: 0.60
				};
			case GameMusic.Level3Theme:
				return {
					filename: "ProSensory/BossSpaceBattle.ogg",
					volume: 0.17
				};
			case GameMusic.MainTheme:
				return {
					filename: "wansti/theme.ogg",
					volume: 0.10
				};
			case GameMusic.OverworldTheme:
				return {
					filename: "Trex0n/peace_at_last.ogg",
					volume: 0.16
				};
			case GameMusic.FortressLoop:
				return {
					filename: "migfus20/fortress_loop.ogg",
					volume: 0.12
				};
			case GameMusic.NolokTalk:
				return {
					filename: "migfus20/nolok_talk.ogg",
					volume: 0.15
				};
		}
	}
};
