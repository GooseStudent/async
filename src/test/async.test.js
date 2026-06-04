import GameSavingLoader from '../async.js';

describe('GameSavingLoader (async/await)', () => {
  test('load должен возвращать Promise с объектом GameSaving', async () => {
    const saving = await GameSavingLoader.load();
    
    expect(saving).toBeInstanceOf(Object);
    expect(saving.id).toBeDefined();
    expect(saving.created).toBeDefined();
    expect(saving.userInfo).toBeDefined();
  });

  test('данные должны соответствовать ожидаемым значениям', async () => {
    const saving = await GameSavingLoader.load();
    
    expect(saving.id).toBe(9);
    expect(saving.created).toBe(1546300800);
    expect(saving.userInfo.name).toBe('Hitman');
    expect(saving.userInfo.level).toBe(10);
  });

  test('load должен выбрасывать ошибку при проблеме', async () => {
    const originalRead = await import('../reader.js');
    const originalJson = await import('../parser.js');
  });
});