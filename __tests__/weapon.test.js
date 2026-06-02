import Weapon from '../src/js/weapon/Weapon';
import Arm from '../src/js/weapon/Arm';
import Bow from '../src/js/weapon/Bow';
import Sword from '../src/js/weapon/Sword';
import Knife from '../src/js/weapon/Knife';
import Staff from '../src/js/weapon/Staff';
import LongBow from '../src/js/weapon/LongBow';
import Axe from '../src/js/weapon/Axe';
import StormStaff from '../src/js/weapon/StormStaff';

describe('Weapon Class', () => {
  let weapon;

  beforeEach(() => {
    weapon = new Weapon('Тестовое оружие', 20, 100, 2);
  });

  test('should create weapon with correct properties', () => {
    expect(weapon.name).toBe('Тестовое оружие');
    expect(weapon.attack).toBe(20);
    expect(weapon.durability).toBe(100);
    expect(weapon.initDurability).toBe(100);
    expect(weapon.range).toBe(2);
  });

  test('takeDamage should reduce durability', () => {
    weapon.takeDamage(30);
    expect(weapon.durability).toBe(70);
  });

  test('takeDamage should not reduce durability below 0', () => {
    weapon.takeDamage(150);
    expect(weapon.durability).toBe(0);
  });

  test('getDamage should return full attack when durability >= 30%', () => {
    weapon.takeDamage(30);
    expect(weapon.getDamage()).toBe(20);
  });

  test('getDamage should return half attack when durability < 30% and > 0', () => {
    weapon.takeDamage(71);
    expect(weapon.getDamage()).toBe(10);
  });

  test('getDamage should return 0 when durability is 0', () => {
    weapon.takeDamage(100);
    expect(weapon.getDamage()).toBe(0);
  });

  test('isBroken should return true when durability is 0', () => {
    weapon.takeDamage(100);
    expect(weapon.isBroken()).toBe(true);
  });

  test('isBroken should return false when durability > 0', () => {
    expect(weapon.isBroken()).toBe(false);
  });
});

describe('Arm Class', () => {
  let arm;

  beforeEach(() => {
    arm = new Arm();
  });

  test('should have correct properties', () => {
    expect(arm.name).toBe('Рука');
    expect(arm.attack).toBe(1);
    expect(arm.durability).toBe(Infinity);
    expect(arm.initDurability).toBe(Infinity);
    expect(arm.range).toBe(1);
  });

  test('takeDamage should not reduce durability', () => {
    arm.takeDamage(100);
    expect(arm.durability).toBe(Infinity);
  });

  test('isBroken should always return false', () => {
    expect(arm.isBroken()).toBe(false);
    arm.takeDamage(1000);
    expect(arm.isBroken()).toBe(false);
  });

  test('getDamage should always return full attack', () => {
    expect(arm.getDamage()).toBe(1);
    arm.takeDamage(100);
    expect(arm.getDamage()).toBe(1);
  });
});

describe('Bow Class', () => {
  let bow;

  beforeEach(() => {
    bow = new Bow();
  });

  test('should have correct properties', () => {
    expect(bow.name).toBe('Лук');
    expect(bow.attack).toBe(10);
    expect(bow.durability).toBe(200);
    expect(bow.initDurability).toBe(200);
    expect(bow.range).toBe(3);
  });

  test('takeDamage should work correctly', () => {
    bow.takeDamage(50);
    expect(bow.durability).toBe(150);
  });

  test('getDamage should return half when durability below 30%', () => {
    bow.takeDamage(141);
    expect(bow.getDamage()).toBe(5);
  });
});

describe('Sword Class', () => {
  let sword;

  beforeEach(() => {
    sword = new Sword();
  });

  test('should have correct properties', () => {
    expect(sword.name).toBe('Меч');
    expect(sword.attack).toBe(25);
    expect(sword.durability).toBe(500);
    expect(sword.initDurability).toBe(500);
    expect(sword.range).toBe(1);
  });
});

describe('Knife Class', () => {
  let knife;

  beforeEach(() => {
    knife = new Knife();
  });

  test('should have correct properties', () => {
    expect(knife.name).toBe('Нож');
    expect(knife.attack).toBe(5);
    expect(knife.durability).toBe(300);
    expect(knife.initDurability).toBe(300);
    expect(knife.range).toBe(1);
  });
});

describe('Staff Class', () => {
  let staff;

  beforeEach(() => {
    staff = new Staff();
  });

  test('should have correct properties', () => {
    expect(staff.name).toBe('Посох');
    expect(staff.attack).toBe(8);
    expect(staff.durability).toBe(300);
    expect(staff.initDurability).toBe(300);
    expect(staff.range).toBe(2);
  });
});

describe('LongBow Class', () => {
  let longBow;

  beforeEach(() => {
    longBow = new LongBow();
  });

  test('should inherit from Bow and override properties', () => {
    expect(longBow.name).toBe('Длинный лук');
    expect(longBow.attack).toBe(15);
    expect(longBow.range).toBe(4);
    expect(longBow.durability).toBe(200);
    expect(longBow.initDurability).toBe(200);
  });
});

describe('Axe Class', () => {
  let axe;

  beforeEach(() => {
    axe = new Axe();
  });

  test('should inherit from Sword and override properties', () => {
    expect(axe.name).toBe('Секира');
    expect(axe.attack).toBe(27);
    expect(axe.durability).toBe(800);
    expect(axe.initDurability).toBe(800);
    expect(axe.range).toBe(1);
  });
});

describe('StormStaff Class', () => {
  let stormStaff;

  beforeEach(() => {
    stormStaff = new StormStaff();
  });

  test('should inherit from Staff and override properties', () => {
    expect(stormStaff.name).toBe('Посох Бури');
    expect(stormStaff.attack).toBe(10);
    expect(stormStaff.range).toBe(3);
    expect(stormStaff.durability).toBe(300);
    expect(stormStaff.initDurability).toBe(300);
  });
});

describe('Edge Cases', () => {
  test('weapon with very high durability', () => {
    const weapon = new Weapon('Прочное оружие', 100, 10000, 5);
    weapon.takeDamage(100);
    expect(weapon.getDamage()).toBe(100);
    weapon.takeDamage(7000);
    expect(weapon.getDamage()).toBe(50);
  });

  test('weapon with zero durability initially', () => {
    const weapon = new Weapon('Сломанное оружие', 10, 0, 1);
    expect(weapon.getDamage()).toBe(0);
    expect(weapon.isBroken()).toBe(true);
  });

  test('multiple takeDamage calls', () => {
    const weapon = new Weapon('Тест', 30, 100, 2);
    weapon.takeDamage(20);
    weapon.takeDamage(20);
    weapon.takeDamage(20);
    expect(weapon.durability).toBe(40);
    expect(weapon.getDamage()).toBe(30);
    weapon.takeDamage(20);
    expect(weapon.durability).toBe(20);
    expect(weapon.getDamage()).toBe(15);
  });
});
