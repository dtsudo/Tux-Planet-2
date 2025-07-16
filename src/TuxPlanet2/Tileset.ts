
const enum Tileset {
	Snow,
	Sign,
	Igloo,
	IceCave,
	Treetops,
	Castle,
	Rail
}

let TilesetUtil = {
	getTilesetFromMapDataTileset: function (mapDataTileset: MapDataTileset): Tileset {
		if (mapDataTileset.name === "Snow")
			return Tileset.Snow;

		if (mapDataTileset.name === "Sign")
			return Tileset.Sign;

		if (mapDataTileset.name === "Igloo")
			return Tileset.Igloo;

		if (mapDataTileset.name === "IceCave")
			return Tileset.IceCave;

		if (mapDataTileset.name === "Treetops")
			return Tileset.Treetops;

		if (mapDataTileset.name === "Castle")
			return Tileset.Castle;

		if (mapDataTileset.name === "Rail")
			return Tileset.Rail;

		throw new Error("Unrecognized tileset");
	},

	getGameImageForTileset: function (tileset: Tileset): GameImage {
		switch (tileset) {
			case Tileset.Snow: return GameImage.TsSnow;
			case Tileset.Sign: return GameImage.SignPost;
			case Tileset.Igloo: return GameImage.Igloo;
			case Tileset.IceCave: return GameImage.IceCaveTiles;
			case Tileset.Treetops: return GameImage.Treetops;
			case Tileset.Castle: return GameImage.TsCastle;
			case Tileset.Rail: return GameImage.Rail;
		}
	}
};
