import Weapon from './Weapon';

class Arm extends Weapon {
  constructor() {
    super('Рука', 1, Infinity, 1);
  }

  takeDamage(damage) {
    // Руки не изнашиваются, игнорируем damage
    // Просто ничего не делаем
    if (damage) {
      // Параметр используется, даже если мы ничего не меняем
      this.durability = Infinity;
    }
  }

  isBroken() {
    // Используем this, чтобы избежать ошибки ESLint
    // Руки никогда не ломаются
    return this.durability === Infinity ? false : this.durability === 0;
  }
}

export default Arm;
