
let EnemyProcessing = {
	processFrame: function (gameState: GameState, enemyMapping: { [index: number]: IEnemy }, frameInput: FrameInput, soundOutput: ISoundOutput, musicOutput: IMusicOutput) {
		let enemiesToBeProcessed: IEnemy[] = gameState.enemies;

		let newEnemies: IEnemy[] = [];

		let shouldScreenWipe = false;
		let shouldCreateAutoSavestate = false;
		let cutscene: ICutscene | null = null;
		let bossHealthDisplayValue: number | null = null;
		let shouldEndLevel = false;

		while (true) {
			if (enemiesToBeProcessed.length === 0)
				break;

			let newlyCreatedEnemies: IEnemy[] = [];

			for (let enemy of enemiesToBeProcessed) {
				let result = enemy.processFrame({
					thisObj: enemy,
					enemyMapping: enemyMapping,
					rngSeed: gameState.rngSeed,
					nextEnemyId: gameState.nextEnemyId,
					difficulty: gameState.difficulty,
					playerState: gameState.playerState,
					tilemap: gameState.tilemap,
					soundOutput: soundOutput
				});

				gameState.nextEnemyId = result.nextEnemyId;

				gameState.rngSeed = result.newRngSeed;

				if (result.shouldEndLevel)
					shouldEndLevel = true;

				if (result.musicToPlay)
					musicOutput.playMusic(result.musicToPlay, 100);

				if (result.shouldScreenWipe)
					shouldScreenWipe = true;

				if (result.shouldCreateAutoSavestate)
					shouldCreateAutoSavestate = true;

				if (result.shouldScreenShake)
					gameState.screenShakeFrameCounter = 0;

				if (result.bossHealthDisplayValue !== undefined && result.bossHealthDisplayValue !== null)
					bossHealthDisplayValue = result.bossHealthDisplayValue;

				if (result.cutscene)
					cutscene = result.cutscene;

				for (let resultEnemy of result.enemies) {
					if (resultEnemy.enemyId === enemy.enemyId) {
						newEnemies.push(resultEnemy);
						enemyMapping[resultEnemy.enemyId] = resultEnemy;
					} else {
						newlyCreatedEnemies.push(resultEnemy);
						enemyMapping[resultEnemy.enemyId] = resultEnemy;
					}
				}
			}

			enemiesToBeProcessed = newlyCreatedEnemies;
		}

		gameState.enemies = newEnemies;

		return {
			shouldScreenWipe,
			shouldCreateAutoSavestate,
			cutscene,
			bossHealthDisplayValue,
			enemyMapping,
			shouldEndLevel
		};
	}
};
