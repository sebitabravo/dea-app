import pool from '../../db';
import { DeaPointService } from '../DeaPointService';
import { PostService } from '../PostService';

jest.mock('../../db', () => ({ __esModule: true, default: { query: jest.fn() } }));

const query = pool.query as unknown as jest.Mock;

beforeEach(() => {
  query.mockReset();
});

describe('DeaPointService.create', () => {
  it('returns the row read back after the insert', async () => {
    const row = { id: 7, user_id: 1, title: 'Plaza', latitude: -38.7, longitude: -72.6 };
    query.mockResolvedValueOnce([{ insertId: 7 }]).mockResolvedValueOnce([[row]]);

    const created = await DeaPointService.create({
      user_id: 1,
      title: '  Plaza  ',
      latitude: -38.7,
      longitude: -72.6,
    });

    expect(created).toEqual(row);
    expect(query).toHaveBeenCalledTimes(2);
    expect(query.mock.calls[0][1]).toEqual([1, 'Plaza', null, -38.7, -72.6]);
    expect(query.mock.calls[1][1]).toEqual([7]);
  });

  it('rejects an out-of-range latitude before touching the database', async () => {
    await expect(
      DeaPointService.create({ user_id: 1, title: 'X', latitude: 91, longitude: 0 })
    ).rejects.toMatchObject({ statusCode: 400 });
    expect(query).not.toHaveBeenCalled();
  });
});

describe('PostService.create', () => {
  it('returns the post with its author after the insert', async () => {
    const row = { id: 3, user_id: 2, title: 'Hola', content: 'Texto', image: null, username: 'ana' };
    query.mockResolvedValueOnce([{ insertId: 3 }]).mockResolvedValueOnce([[row]]);

    const created = await PostService.create(2, 'Hola', 'Texto');

    expect(created).toEqual(row);
    expect(query.mock.calls[0][1]).toEqual([2, 'Hola', 'Texto', null]);
    expect(query.mock.calls[1][1]).toEqual([3]);
  });

  it('rejects an empty title', async () => {
    await expect(PostService.create(2, '   ', 'Texto')).rejects.toMatchObject({ statusCode: 400 });
    expect(query).not.toHaveBeenCalled();
  });
});
