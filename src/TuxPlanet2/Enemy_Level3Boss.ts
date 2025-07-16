
type Level3BossEnemy = {
	getXMibi: () => number,
	getYMibi: () => number,
	hasStartedBossFight: () => boolean
}

type Level3BossPhase = {
	getSnapshot: () => Level3BossPhase,
	getXMibi: () => number,
	getYMibi: () => number,
	hasStartedBossFight: () => boolean,
	hasFinishedBossFight: () => boolean,
	processFrame: (input: {
			bossEnemyId: number,
			thisPhaseObj: Level3BossPhase,
			rngSeed: number,
			nextEnemyId: number,
			difficulty: Difficulty,
			playerState: PlayerState,
			tilemap: Tilemap,
			soundOutput: ISoundOutput
		}) => {
			newBossPhase: Level3BossPhase,
			newBossMinionEnemies: (IEnemy & Level3BossMinionEnemy)[],
			newNonMinionEnemies: IEnemy[],
			newRngSeed: number,
			nextEnemyId: number,
			hasBossJump1Finished: boolean,
			hasBossJump2Finished: boolean,
			hasBossJump3Finished: boolean,
			hasBossCrashedIntoWall: boolean,
			shouldCreateAutoSavestate: boolean
	},
	render: (displayOutput: IDisplayOutput) => void,
	getHitboxes: () => Hitbox[] | null,
	getDamageboxes: () => Hitbox[] | null
}

let Enemy_Level3Boss = ((function () {

	let INITIAL_HP = 5000;

	let getEnemy = function (
			bossPhase: Level3BossPhase,
			bossMinionEnemyIds: number[],
			hp: number,
			deadFrameCount: number | null,
			enemyId: number): IEnemy & Level3BossEnemy {

		let getSnapshot = function (): IEnemy & Level3BossEnemy {

			return getEnemy(
				bossPhase.getSnapshot(),
				[...bossMinionEnemyIds],
				hp,
				deadFrameCount,
				enemyId);
		};

		let processFrame: enemyProcessFrameFunction = function ({ thisObj, enemyMapping, rngSeed, nextEnemyId, difficulty, playerState, tilemap, soundOutput }) {
			
			bossMinionEnemyIds = bossMinionEnemyIds.filter(bossMinionEnemyId => enemyMapping[bossMinionEnemyId]);

			let processFrameResult = bossPhase.processFrame({
				bossEnemyId: enemyId,
				thisPhaseObj: bossPhase,
				rngSeed: rngSeed,
				nextEnemyId: nextEnemyId,
				difficulty: difficulty,
				playerState: playerState,
				tilemap: tilemap,
				soundOutput: soundOutput
			});

			bossPhase = processFrameResult.newBossPhase;
			nextEnemyId = processFrameResult.nextEnemyId;

			let enemies = [thisObj];

			for (let newBossMinionEnemy of processFrameResult.newBossMinionEnemies) {
				enemies.push(newBossMinionEnemy);
				bossMinionEnemyIds.push(newBossMinionEnemy.getLevel3BossMinionEnemyId());
			}

			for (let newNonMinionEnemy of processFrameResult.newNonMinionEnemies) {
				enemies.push(newNonMinionEnemy);
			}

			if (processFrameResult.hasBossJump1Finished) {
				for (let bossMinionEnemyId of bossMinionEnemyIds) {
					let bossMinionEnemy: IEnemy | undefined = enemyMapping[bossMinionEnemyId];

					if (bossMinionEnemy) {
						(bossMinionEnemy as IEnemy & Level3BossMinionEnemy).notifyBossJump1Finished();
					}
				}
			}

			if (processFrameResult.hasBossJump2Finished) {
				for (let bossMinionEnemyId of bossMinionEnemyIds) {
					let bossMinionEnemy: IEnemy | undefined = enemyMapping[bossMinionEnemyId];

					if (bossMinionEnemy) {
						(bossMinionEnemy as IEnemy & Level3BossMinionEnemy).notifyBossJump2Finished();
					}
				}
			}

			if (processFrameResult.hasBossJump3Finished) {
				for (let bossMinionEnemyId of bossMinionEnemyIds) {
					let bossMinionEnemy: IEnemy | undefined = enemyMapping[bossMinionEnemyId];

					if (bossMinionEnemy) {
						(bossMinionEnemy as IEnemy & Level3BossMinionEnemy).notifyBossJump3Finished();
					}
				}
			}

			if (processFrameResult.hasBossCrashedIntoWall) {
				for (let bossMinionEnemyId of bossMinionEnemyIds) {
					let bossMinionEnemy: IEnemy | undefined = enemyMapping[bossMinionEnemyId];

					if (bossMinionEnemy) {
						(bossMinionEnemy as IEnemy & Level3BossMinionEnemy).notifyBossCrashIntoWall();
					}
				}
			}

			let actualBossHealthDisplayValue = Math.ceil(hp * 100 / INITIAL_HP);
			let displayedBossHealthDisplayValue = bossPhase.hasStartedBossFight() && !bossPhase.hasFinishedBossFight()
				? actualBossHealthDisplayValue
				: null;

			for (let bossMinionEnemyId of bossMinionEnemyIds) {
				let bossMinionEnemy: IEnemy | undefined = enemyMapping[bossMinionEnemyId];

				if (bossMinionEnemy) {
					(bossMinionEnemy as IEnemy & Level3BossMinionEnemy).notifyBossHealthPercentage(actualBossHealthDisplayValue);
				}
			}

			if (hp <= 0 && deadFrameCount === null) {
				deadFrameCount = 0;

				bossPhase = Enemy_Level3BossDeadPhase.getBossPhase({ xMibi: bossPhase.getXMibi(), yMibi: bossPhase.getYMibi() });
			}

			let shouldEndLevel = false;
			let shouldScreenWipe = false;

			if (deadFrameCount !== null) {
				deadFrameCount++;

				if (deadFrameCount === 1)
					shouldScreenWipe = true;

				if (deadFrameCount > GameStateProcessing.SCREEN_WIPE_MAX_COUNTDOWN + 180 && playerState.isDeadFrameCount === null)
					shouldEndLevel = true;
			}

			return {
				enemies: enemies,
				newRngSeed: processFrameResult.newRngSeed,
				nextEnemyId: nextEnemyId,
				shouldEndLevel: shouldEndLevel,
				musicToPlay: bossPhase.hasStartedBossFight() ? GameMusic.FortressLoop : GameMusic.NolokTalk,
				shouldScreenWipe: shouldScreenWipe,
				shouldCreateAutoSavestate: processFrameResult.shouldCreateAutoSavestate,
				bossHealthDisplayValue: displayedBossHealthDisplayValue,
				shouldScreenShake: processFrameResult.hasBossCrashedIntoWall
			};
		};

		let render = function (displayOutput: IDisplayOutput) {
			bossPhase.render(displayOutput);
		};

		let getXMibi = function () {
			return bossPhase.getXMibi();
		};

		let getYMibi = function () {
			return bossPhase.getYMibi();
		};

		let hasStartedBossFight = function () {
			return bossPhase.hasStartedBossFight();
		};

		let getHitboxes = function () {
			return bossPhase.getHitboxes();
		};

		let getDamageboxes = function () {
			return bossPhase.getDamageboxes();
		};

		let onCollideWithPlayerBullet = function () {
			hp--;
			return true;
		};

		return {
			getXMibi,
			getYMibi,
			hasStartedBossFight,
			getSnapshot,
			isBullet: false,
			isBackground: false,
			processFrame,
			getHitboxes,
			getDamageboxes,
			onCollideWithPlayer: function () { return true; },
			onCollideWithPlayerBullet,
			onScreenWipe: function (countdown: number) { },
			render,
			enemyId
		};
	};

	return {
		getEnemy: function ({ enemyId }: { enemyId: number }): IEnemy & Level3BossEnemy {

			let bossPhase: Level3BossPhase = Enemy_Level3BossIntro1Phase.getBossPhase();

			return getEnemy(bossPhase, [], INITIAL_HP, null, enemyId);
		}
	};
})());
