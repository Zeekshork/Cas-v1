class GameState {
  constructor() {
    this.currentAreaId = 'title';
    this.playerPosition = { x: 0, y: 0 };
    this.activeCharacterId = 'seraphine';
  }

  setArea(id) {
    this.currentAreaId = id;
  }

  setPosition(x, y) {
    this.playerPosition.x = x;
    this.playerPosition.y = y;
  }

  serialize() {
    return {
      currentAreaId: this.currentAreaId,
      playerPosition: { ...this.playerPosition },
      activeCharacterId: this.activeCharacterId,
    };
  }

  deserialize(data = {}) {
    if (data.currentAreaId) this.currentAreaId = data.currentAreaId;
    if (data.playerPosition) this.playerPosition = { ...data.playerPosition };
    if (data.activeCharacterId) this.activeCharacterId = data.activeCharacterId;
  }
}

export const gameState = new GameState();
