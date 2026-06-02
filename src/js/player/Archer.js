import Player from './Player';
import Bow from '../weapon/Bow';
import Knife from '../weapon/Knife';
import Arm from '../weapon/Arm';

class Archer extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 35;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';
    this.weapon = new Bow();
    this.weaponsQueue = [new Knife(), new Arm()];
  }

  getDamage(distance) {
    if (distance > this.weapon.range) {
      return 0;
    }
    const weaponDamage = this.weapon.getDamage();
    const attackPlusWeapon = this.attack + weaponDamage;
    const luckValue = this.getLuck();
    const baseDamage = attackPlusWeapon * luckValue * distance;
    return baseDamage / this.weapon.range;
  }
}

export default Archer;
