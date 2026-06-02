import Player from './Player';
import Staff from '../weapon/Staff';
import Knife from '../weapon/Knife';
import Arm from '../weapon/Arm';

class Mage extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 70;
    this.magic = 100;
    this.attack = 5;
    this.agility = 8;
    this.description = 'Маг';
    this.weapon = new Staff();
    this.weaponsQueue = [new Knife(), new Arm()];
  }

  takeDamage(damage) {
    if (this.magic > this.magic * 0.5) {
      const reducedDamage = damage / 2;
      this.magic = Math.max(0, this.magic - 12);
      super.takeDamage(reducedDamage);
      console.log(`${this.name} использует магический щит! Урон снижен вдвое.`);
    } else {
      super.takeDamage(damage);
    }
  }
}

export default Mage;
