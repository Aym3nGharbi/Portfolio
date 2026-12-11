export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '') => base + '/' + path.replace(/^\//, '').replace(/\/$/, '') + (path ? '/' : '');
export const asset = (path: string) => base + '/' + path.replace(/^\//, '');
