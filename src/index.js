import './css/style.css';
import play from './js/game';
import Warrior from './js/player/Warrior';
import Mage from './js/player/Mage';
import Archer from './js/player/Archer';
import Dwarf from './js/player/Dwarf';
import Crossbowman from './js/player/Crossbowman';
import Demiurge from './js/player/Demiurge';

// Создаем игроков
const players = [
  new Warrior(1, 'Алёша Попович'),
  new Mage(2, 'Гендальф'),
  new Archer(3, 'Леголас'),
  new Dwarf(4, 'Гимли'),
  new Crossbowman(5, 'Арбалетчик'),
  new Demiurge(6, 'Демиург'),
];

// Запускаем игру
const winner = play(players);

// Выводим результат
console.log('\nРезультат игры:');
if (winner) {
  console.log(`🏆 Победитель: ${winner.description} ${winner.name} 🏆`);
}
