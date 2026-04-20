class PlayerState {
  constructor() {
    this.level = 1;
    this.xp = 0;
    this.hp = 100;
    this.hpMax = 100;
    this.mp = 30;
    this.mpMax = 30;
    this.hearts = 5;
    this.stats = { atk: 10, def: 5, mag: 5, luck: 3 };
    this.abilities = {
      doubleJump: false,
      dash: false,
      wallCling: false,
      bloodStep: false,
    };
    this.inventory = [];
    this.equipment = {
      weapon: null,
      offhand: null,
      armor: null,
      relic1: null,
      relic2: null,
      accessory: null,
    };
  }

  serialize() {
    return {
      level: this.level,
      xp: this.xp,
      hp: this.hp,
      hpMax: this.hpMax,
      mp: this.mp,
      mpMax: this.mpMax,
      hearts: this.hearts,
      stats: { ...this.stats },
      abilities: { ...this.abilities },
      inventory: [...this.inventory],
      equipment: { ...this.equipment },
    };
  }

  deserialize(data = {}) {
    Object.assign(this, data);
    if (data.stats) this.stats = { ...data.stats };
    if (data.abilities) this.abilities = { ...data.abilities };
    if (data.inventory) this.inventory = [...data.inventory];
    if (data.equipment) this.equipment = { ...data.equipment };
  }
}

export const playerState = new PlayerState();
