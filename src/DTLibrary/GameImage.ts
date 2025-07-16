
const enum GameImage {
	SoundOn_Black,
	SoundOff_Black,
	MusicOn_Black,
	MusicOff_Black,
	SoundOn_White,
	SoundOff_White,
	MusicOn_White,
	MusicOff_White,
	KonqiAir,
	TinyFlame,
	TinyFlameBlue,
	FlyAmanita,
	Smartcap,
	Smartcap_Mirrored,
	Snowfly,
	Snowfly_Mirrored,
	OgJumpy,
	OgJumpy_Mirrored,
	Ocean,
	Noone,
	NooneIce,
	ExplodeF,
	Strawberry,
	Freezewave,
	Poof,
	OverworldTileset_Snow,
	OverworldTileset_PathDirt,
	OverworldTileset_TownsSnow,
	LevelIcons,
	KonqiO,
	OwlBrown,
	DarkKonqi,
	DarkKonqi_Mirrored,
	Spikes,
	Icicle,
	IcicleGreen,
	Flame,
	FlameBlue,
	FlameGreen,
	Fireball,
	CyraDoll,
	DashieDoll,
	Iceball,
	IceballBlue,
	IceballGreen,
	Coin,
	Skull,
	BossHealth,
	BossDoor,
	ExplodeI,
	ExplodeIGreen,
	BouncySnow,
	BouncySnow_Mirrored,
	TsSnow,
	TsCastle,
	Rail,
	Sawblade,
	SignPost,
	Igloo,
	IceCaveTiles,
	Treetops,
	Level1Screenshot,
	Level2Screenshot,
	Level3Screenshot,
	Yeti,
	Yeti_Mirrored,
	HitYellow,
	HitYellow_Mirrored
}

let GameImageUtil = {
	getImageNames: function (): GameImage[] {
		return [
			GameImage.SoundOn_Black,
			GameImage.SoundOff_Black,
			GameImage.MusicOn_Black,
			GameImage.MusicOff_Black,
			GameImage.SoundOn_White,
			GameImage.SoundOff_White,
			GameImage.MusicOn_White,
			GameImage.MusicOff_White,
			GameImage.KonqiAir,
			GameImage.TinyFlame,
			GameImage.TinyFlameBlue,
			GameImage.FlyAmanita,
			GameImage.Smartcap,
			GameImage.Smartcap_Mirrored,
			GameImage.Snowfly,
			GameImage.Snowfly_Mirrored,
			GameImage.OgJumpy,
			GameImage.OgJumpy_Mirrored,
			GameImage.Ocean,
			GameImage.Noone,
			GameImage.NooneIce,
			GameImage.ExplodeF,
			GameImage.Strawberry,
			GameImage.Freezewave,
			GameImage.Poof,
			GameImage.OverworldTileset_Snow,
			GameImage.OverworldTileset_PathDirt,
			GameImage.OverworldTileset_TownsSnow,
			GameImage.LevelIcons,
			GameImage.KonqiO,
			GameImage.OwlBrown,
			GameImage.DarkKonqi,
			GameImage.DarkKonqi_Mirrored,
			GameImage.Spikes,
			GameImage.Icicle,
			GameImage.IcicleGreen,
			GameImage.Flame,
			GameImage.FlameBlue,
			GameImage.FlameGreen,
			GameImage.Fireball,
			GameImage.CyraDoll,
			GameImage.DashieDoll,
			GameImage.Iceball,
			GameImage.IceballBlue,
			GameImage.IceballGreen,
			GameImage.Coin,
			GameImage.Skull,
			GameImage.BossHealth,
			GameImage.BossDoor,
			GameImage.ExplodeI,
			GameImage.ExplodeIGreen,
			GameImage.BouncySnow,
			GameImage.BouncySnow_Mirrored,
			GameImage.TsSnow,
			GameImage.TsCastle,
			GameImage.Rail,
			GameImage.Sawblade,
			GameImage.SignPost,
			GameImage.Igloo,
			GameImage.IceCaveTiles,
			GameImage.Treetops,
			GameImage.Level1Screenshot,
			GameImage.Level2Screenshot,
			GameImage.Level3Screenshot,
			GameImage.Yeti,
			GameImage.Yeti_Mirrored,
			GameImage.HitYellow,
			GameImage.HitYellow_Mirrored
		];
	},
	
	getFilename: function (image: GameImage): string {
		switch (image) {
			case GameImage.SoundOn_Black: return "Kenney/SoundOn_Black.png";
			case GameImage.SoundOff_Black: return "Kenney/SoundOff_Black.png";
			case GameImage.MusicOn_Black: return "Kenney/MusicOn_Black.png";
			case GameImage.MusicOff_Black: return "Kenney/MusicOff_Black.png";
			case GameImage.SoundOn_White: return "Kenney/SoundOn_White.png";
			case GameImage.SoundOff_White: return "Kenney/SoundOff_White.png";
			case GameImage.MusicOn_White: return "Kenney/MusicOn_White.png";
			case GameImage.MusicOff_White: return "Kenney/MusicOff_White.png";
			case GameImage.KonqiAir: return "KelvinShadewing/konqiair.png";
			case GameImage.TinyFlame: return "KelvinShadewing/tinyflame.png";
			case GameImage.TinyFlameBlue: return "KelvinShadewing/tinyflameBlue.png";
			case GameImage.FlyAmanita: return "KelvinShadewing/flyamanita.png";
			case GameImage.Smartcap: return "KelvinShadewing/smartcap.png";
			case GameImage.Smartcap_Mirrored: return "KelvinShadewing/smartcap_mirrored.png";
			case GameImage.Snowfly: return "KelvinShadewing/snowfly.png";
			case GameImage.Snowfly_Mirrored: return "KelvinShadewing/snowfly_mirrored.png";
			case GameImage.OgJumpy: return "CrystalizedSun/og-jumpy.png";
			case GameImage.OgJumpy_Mirrored: return "CrystalizedSun/og-jumpy_mirrored.png";
			case GameImage.Ocean: return "KnoblePersona/ocean.png";
			case GameImage.Noone: return "KelvinShadewing/noone.png";
			case GameImage.NooneIce: return "KelvinShadewing/noone_ice.png";
			case GameImage.ExplodeF: return "KelvinShadewing/explodeF.png";
			case GameImage.Strawberry: return "KelvinShadewing/strawberry.png";
			case GameImage.Freezewave: return "KelvinShadewing/freezewave.png";
			case GameImage.Poof: return "KelvinShadewing/poof.png";
			case GameImage.OverworldTileset_Snow: return "BenCreating/Snow/Snow.png";
			case GameImage.OverworldTileset_PathDirt: return "BenCreating/PathDirt.png";
			case GameImage.OverworldTileset_TownsSnow: return "BenCreating/Snow/TownsSnow.png";
			case GameImage.LevelIcons: return "KelvinShadewing/level-icons.png";
			case GameImage.KonqiO: return "KelvinShadewing/konqiO.png";
			case GameImage.OwlBrown: return "KelvinShadewing/owl-brown.png";
			case GameImage.DarkKonqi: return "KelvinShadewing/konqi_dark.png";
			case GameImage.DarkKonqi_Mirrored: return "KelvinShadewing/konqi_dark_mirrored.png";
			case GameImage.Spikes: return "FrostC/spikes.png";
			case GameImage.Icicle: return "KelvinShadewing/icicle.png";
			case GameImage.IcicleGreen: return "KelvinShadewing/icicle_green.png";
			case GameImage.Flame: return "KelvinShadewing/flame.png";
			case GameImage.FlameBlue: return "KelvinShadewing/flameBlue.png";
			case GameImage.FlameGreen: return "KelvinShadewing/flameGreen.png";
			case GameImage.Fireball: return "KelvinShadewing/fireball.png";
			case GameImage.CyraDoll: return "KelvinShadewing/cyradoll.png";
			case GameImage.DashieDoll: return "KelvinShadewing/dashie-doll.png";
			case GameImage.Iceball: return "KelvinShadewing/iceball.png";
			case GameImage.IceballBlue: return "KelvinShadewing/iceball_blue.png";
			case GameImage.IceballGreen: return "KelvinShadewing/iceball_green.png";
			case GameImage.Coin: return "KelvinShadewing/coin.png";
			case GameImage.Skull: return "KelvinShadewing/skull.png";
			case GameImage.BossHealth: return "KelvinShadewing/boss-health.png";
			case GameImage.BossDoor: return "KelvinShadewing/boss-door.png";
			case GameImage.ExplodeI: return "KelvinShadewing/explodeI.png";
			case GameImage.ExplodeIGreen: return "KelvinShadewing/explodeI_green.png";
			case GameImage.BouncySnow: return "KelvinShadewing/bouncysnow.png";
			case GameImage.BouncySnow_Mirrored: return "KelvinShadewing/bouncysnow_mirrored.png";
			case GameImage.TsSnow: return "KelvinShadewing/tssnow.png";
			case GameImage.TsCastle: return "Jetrel/tsCastle.png";
			case GameImage.Rail: return "KelvinShadewing/rail.png";
			case GameImage.Sawblade: return "KelvinShadewing/sawblade.png";
			case GameImage.SignPost: return "Nemisys/signpost.png";
			case GameImage.Igloo: return "KelvinShadewing/igloo.png";
			case GameImage.IceCaveTiles: return "KelvinShadewing/icecavetiles.png";
			case GameImage.Treetops: return "Treetops/treetops.png";
			case GameImage.Level1Screenshot: return "Screenshots/Level1Screenshot.png";
			case GameImage.Level2Screenshot: return "Screenshots/Level2Screenshot.png";
			case GameImage.Level3Screenshot: return "Screenshots/Level3Screenshot.png";
			case GameImage.Yeti: return "KelvinShadewing/yeti.png";
			case GameImage.Yeti_Mirrored: return "KelvinShadewing/yeti_mirrored.png";
			case GameImage.HitYellow: return "KelvinShadewing/hit-yellow.png";
			case GameImage.HitYellow_Mirrored: return "KelvinShadewing/hit-yellow_mirrored.png";
		}
	}
};
