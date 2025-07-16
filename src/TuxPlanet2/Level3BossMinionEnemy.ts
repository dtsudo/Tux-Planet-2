
type Level3BossMinionEnemy = {
	getLevel3BossMinionEnemyId: () => number,
	notifyBossHealthPercentage: (healthPercentage: number) => void,
	notifyBossJump1Finished: () => void,
	notifyBossJump2Finished: () => void,
	notifyBossJump3Finished: () => void,
	notifyBossCrashIntoWall: () => void
}

type Level3BossSubMinionEnemy = {
	getLevel3BossSubMinionEnemyId: () => number,
	notifyBossCrashIntoWall: () => void
}
