import Mage from './Mage';
import StormStaff from '../weapon/StormStaff';
import Knife from '../weapon/Knife';
import Arm from '../weapon/Arm';

class Demiurge extends Mage {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 120;
    this.attack = 6;
    this.luck = 12;
    this.description = 'Демиург';
    this.weapon = new StormStaff();
    this.weaponsQueue = [new Knife(), new Arm()];
  }

  getDamage(distance) {
    let damage = super.getDamage(distance);
    if (this.magic > 0 && this.getLuck() > 0.6) {
      damage *= 1.5;
      console.log(`${this.name} усиливает атаку магией! Урон увеличен на 50%`);
    }
    return damage;
  }
}

export default Demiurge;
