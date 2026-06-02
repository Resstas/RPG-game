import Archer from './Archer';
import LongBow from '../weapon/LongBow';
import Knife from '../weapon/Knife';
import Arm from '../weapon/Arm';

class Crossbowman extends Archer {
  constructor(position, name) {
    super(position, name);
    this.life = 85;
    this.attack = 8;
    this.agility = 20;
    this.luck = 15;
    this.description = 'Арбалетчик';
    this.weapon = new LongBow();
    this.weaponsQueue = [new Knife(), new Arm()];
  }
}

export default Crossbowman;
