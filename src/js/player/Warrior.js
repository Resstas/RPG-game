import Player from './Player';
import Sword from '../weapon/Sword';
import Knife from '../weapon/Knife';
import Arm from '../weapon/Arm';

class Warrior extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 120;
    this.speed = 2;
    this.attack = 10;
    this.description = 'Воин';
    this.weapon = new Sword();
    this.weaponsQueue = [new Knife(), new Arm()];
  }

  takeDamage(damage) {
    if (this.life < this.life * 0.5 && this.getLuck() > 0.8 && this.magic > 0) {
      const magicDamage = Math.min(damage, this.magic);
      this.magic = Math.max(0, this.magic - magicDamage);
      const remainingDamage = damage - magicDamage;
      if (remainingDamage > 0) {
        super.takeDamage(remainingDamage);
      }
      console.log(`${this.name} использует магию для защиты! Урон ${magicDamage} поглощён маной.`);
    } else {
      super.takeDamage(damage);
    }
  }
}

export default Warrior;
