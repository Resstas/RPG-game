import Warrior from './Warrior';
import Axe from '../weapon/Axe';
import Knife from '../weapon/Knife';
import Arm from '../weapon/Arm';

class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.life = 130;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.weapon = new Axe();
    this.weaponsQueue = [new Knife(), new Arm()];
    this.attackCounter = 0;
  }

  takeDamage(damage) {
    this.attackCounter += 1;
    if (this.attackCounter % 6 === 0 && this.getLuck() > 0.5) {
      const reducedDamage = damage / 2;
      super.takeDamage(reducedDamage);
      console.log(`${this.name} отражает часть урона! Получено ${reducedDamage} вместо ${damage}`);
    } else {
      super.takeDamage(damage);
    }
  }
}

export default Dwarf;
