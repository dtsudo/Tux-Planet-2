
let Cutscene_Level3Boss = ((function () {

	let getCutscene = function (
			xMibi: number,
			hasSpawnedBoss: boolean,
			bossEnemyId: number | null): ICutscene {

		let getSnapshot = function (thisObj: ICutscene): ICutscene {
			return getCutscene(xMibi, hasSpawnedBoss, bossEnemyId);
		};

		let processFrame = function (input: CutsceneProcessFrameInput): { updatedFrameInput: FrameInput, shouldCreateAutoSavestate: boolean } {

			let gameState = input.gameState;

			if (!gameState.tilemap.hasReachedEndOfMap())
				xMibi += gameState.tilemap.getXVelocityForEnemiesInMibipixelsPerFrame();

			let updatedFrameInput = {
				up: false,
				down: false,
				left: false,
				right: false,
				shoot: false,
				continueDialogue: input.frameInput.continueDialogue,
				debug_toggleInvulnerability: input.frameInput.debug_toggleInvulnerability
			};

			if (gameState.tilemap.hasReachedEndOfMap() && gameState.playerState.xMibi < xMibi)
				gameState.playerState.xMibi += 900;

			if (gameState.playerState.xMibi > xMibi) 
				gameState.playerState.xMibi = xMibi;

			if (!hasSpawnedBoss && gameState.tilemap.hasReachedEndOfMap()) {
				hasSpawnedBoss = true;
				bossEnemyId = gameState.nextEnemyId++;
				let boss = Enemy_Level3Boss.getEnemy({ enemyId: bossEnemyId });

				gameState.enemies.push(boss);
				input.enemyMapping[bossEnemyId] = boss;
			}

			if (bossEnemyId !== null) {

				let bossEnemy: IEnemy | undefined = input.enemyMapping[bossEnemyId];

				if (bossEnemy) {
					let bossEnemyAsLevel3BossEnemy = bossEnemy as (IEnemy & Level3BossEnemy);

					if (bossEnemyAsLevel3BossEnemy.hasStartedBossFight()) {
						gameState.background.startBoss();
						gameState.tilemap.startBoss();
						gameState.tilemap = Level3BossTilemap.getTilemap({ underlyingTilemap: gameState.tilemap });
						gameState.cutscene = null;
					}
				}
			}

			return {
				updatedFrameInput: updatedFrameInput,
				shouldCreateAutoSavestate: false
			};
		};

		return {
			getSnapshot,
			processFrame,
			render: function (displayOutput: IDisplayOutput): void { }
		};
	};

	return {
		getCutscene: function ({ xMibi }: { xMibi: number }): ICutscene {
			return getCutscene(xMibi, false, null);
		}
	};
})());
