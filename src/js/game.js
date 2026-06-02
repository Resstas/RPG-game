import Warrior from './player/Warrior';
import Mage from './player/Mage';
import Archer from './player/Archer';
import Dwarf from './player/Dwarf';
import Crossbowman from './player/Crossbowman';
import Demiurge from './player/Demiurge';

function play() {
  console.log('Игра началась!');
  const players = [
    new Warrior(1, 'Воин'),
    new Mage(2, 'Маг'),
    new Archer(3, 'Лучник'),
    new Dwarf(4, 'Гном'),
    new Crossbowman(5, 'Арбалетчик'),
    new Demiurge(6, 'Демиург'),
  ];

  players.forEach((player) => {
    console.log(`${player.description} ${player.name}: жизнь=${player.life}, магия=${player.magic}, оружие=${player.weapon.name}`);
  });

  return players;
}

export default play;
