import axios from 'axios';
import { adapter } from './demo-api';

const api = axios.create({ adapter });
beforeEach(() => localStorage.clear());

describe('demoAdapter', () => {
  it('persists favourites and reviews without a server', async () => {
    await api.post('/login', { email: 'guest@example.com', password: 'demo123' });
    const { data: offers } = await api.get<{id: string}[]>('/offers');
    const id = offers[0].id;
    await api.post(`/favorite/${id}/1`);
    expect((await api.get('/favorite')).data).toHaveLength(1);
    await api.post(`/comments/${id}`, { comment: 'A sample review long enough to exercise the complete saving flow.', rating: 5 });
    expect((await axios.create({ adapter }).get(`/comments/${id}`)).data).toHaveLength(1);
    await api.post(`/favorite/${id}/0`);
    expect((await api.get('/favorite')).data).toHaveLength(0);
  });
  it('rejects invalid reviews and inaccessible storage', async () => {
    await api.post('/login');
    await expect(api.post('/comments/1-1', { comment: 'short', rating: 0 })).rejects.toThrow();
    const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage full');
    });
    await expect(api.post('/favorite/1-1/1')).rejects.toThrow('Storage full');
    write.mockRestore();
  });
});
