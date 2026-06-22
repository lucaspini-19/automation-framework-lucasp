import { expect, test } from '@playwright/test';
import { env } from '../../src/config/env';

test.describe('API de publicaciones', () => {
  test('obtiene una publicación por ID', async ({ request }) => {
    const response = await request.get(`${env.apiBaseUrl}/posts/1`);

    expect(response.status()).toBe(200);
    await expect(response).toBeOK();

    const post: { id: number; userId: number; title: string; body: string } =
      await response.json();

    expect(post).toMatchObject({ id: 1, userId: 1 });
    expect(post.title.length).toBeGreaterThan(0);
  });
});
