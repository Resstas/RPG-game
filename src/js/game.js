function play(players) {
  console.log('=== НАЧАЛО БИТВЫ ===');
  console.log('Участники:');
  players.forEach((player) => {
    console.log(`${player.description} ${player.name}: жизнь=${player.life}, магия=${player.magic}, оружие=${player.weapon.name}, позиция=${player.position}`);
  });
  console.log('===================\n');

  let turnNumber = 0;
  let alivePlayers = players.filter((p) => !p.isDead());

  while (alivePlayers.length > 1 && turnNumber < 1000) {
    turnNumber += 1;
    console.log(`\n--- Ход ${turnNumber} ---`);

    const sortedPlayers = [...alivePlayers].sort((a, b) => b.speed - a.speed);
    const currentAlivePlayers = [...alivePlayers];

    // Используем обычный for loop вместо forEach с замыканием
    for (let i = 0; i < sortedPlayers.length; i += 1) {
      const player = sortedPlayers[i];
      if (!player.isDead()) {
        console.log(`\nХод игрока: ${player.name} (${player.description})`);
        player.turn(currentAlivePlayers);

        // Обновляем alivePlayers после каждого хода
        alivePlayers = alivePlayers.filter((p) => !p.isDead());
      }
    }
  }

  console.log('\n=== БИТВА ОКОНЧЕНА ===');
  const winner = alivePlayers[0];
  if (winner) {
    console.log(`ПОБЕДИТЕЛЬ: ${winner.description} ${winner.name}!`);
    console.log(`Осталось жизни: ${winner.life}, маны: ${winner.magic}`);
  } else {
    console.log('Ничья! Все игроки погибли.');
  }

  return winner;
}

export default play;
