import Arm from '../weapon/Arm';

class Player {
  constructor(position, name) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.weapon = new Arm();
    this.position = position;
    this.name = name;
    this.weaponsQueue = [];
  }

  getLuck() {
    const randomNumber = Math.random() * 100;
    return (randomNumber + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range) {
      return 0;
    }
    const weaponDamage = this.weapon.getDamage();
    const attackPlusWeapon = this.attack + weaponDamage;
    const luckValue = this.getLuck();
    const baseDamage = attackPlusWeapon * luckValue;
    return baseDamage / distance;
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - damage);
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    const actualDistance = Math.min(distance, this.speed);
    this.position -= actualDistance;
  }

  moveRight(distance) {
    const actualDistance = Math.min(distance, this.speed);
    this.position += actualDistance;
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(Math.abs(distance));
    } else {
      this.moveRight(distance);
    }
  }

  isAttackBlocked() {
    const blockChance = (100 - this.luck) / 100;
    return this.getLuck() > blockChance;
  }

  dodged() {
    const dodgeChance = (100 - this.agility - this.speed * 3) / 100;
    return this.getLuck() > dodgeChance;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      console.log(`${this.name} заблокировал атаку! Оружие повреждено.`);
      return;
    }
    if (this.dodged()) {
      console.log(`${this.name} уклонился от атаки!`);
      return;
    }
    this.takeDamage(damage);
    console.log(`${this.name} получил ${damage} урона. Осталось жизни: ${this.life}`);
  }

  checkWeapon() {
    if (this.weapon.isBroken() && this.weaponsQueue.length > 0) {
      const newWeapon = this.weaponsQueue.shift();
      console.log(`${this.name} меняет оружие ${this.weapon.name} на ${newWeapon.name}`);
      this.weapon = newWeapon;
    }
  }

  tryAttack(enemy) {
    const distance = Math.abs(this.position - enemy.position);

    if (distance > this.weapon.range) {
      console.log(`${this.name} не достаёт до ${enemy.name} (дистанция ${distance} > ${this.weapon.range})`);
      return;
    }

    this.weapon.takeDamage(10 * this.getLuck());
    let damage = this.getDamage(distance);

    if (this.position === enemy.position) {
      damage *= 2;
      enemy.moveRight(1);
      console.log(`${this.name} атакует в упор! Урон удвоен. ${enemy.name} отлетает на позицию ${enemy.position}`);
    }

    console.log(`${this.name} атакует ${enemy.name} с уроном ${damage}`);
    enemy.takeAttack(damage);
    this.checkWeapon();
    enemy.checkWeapon();
  }

  chooseEnemy(players) {
    const aliveEnemies = players.filter((p) => p !== this && !p.isDead());
    if (aliveEnemies.length === 0) return null;

    return aliveEnemies.reduce((min, player) => (player.life < min.life ? player : min));
  }

  moveToEnemy(enemy) {
    const distance = enemy.position - this.position;
    if (Math.abs(distance) > 0) {
      this.move(Math.sign(distance) * this.speed);
      console.log(`${this.name} движется к ${enemy.name}. Новая позиция: ${this.position}`);
    }
  }

  turn(players) {
    const enemy = this.chooseEnemy(players);
    if (enemy && !this.isDead()) {
      this.moveToEnemy(enemy);
      this.tryAttack(enemy);
    }
  }
}

export default Player;
