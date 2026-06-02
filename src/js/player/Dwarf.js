import Warrior from './Warrior';
import Axe from '../weapon/Axe';

class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.life = 130;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.weapon = new Axe();
  }
}

export default Dwarf;
