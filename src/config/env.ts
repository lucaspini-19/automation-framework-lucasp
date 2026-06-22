export const env = {
  standardUser: process.env.STANDARD_USER ?? 'standard_user',
  standardPassword: process.env.STANDARD_PASSWORD ?? 'secret_sauce',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com'
};
