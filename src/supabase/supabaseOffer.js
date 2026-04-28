import { MOCK_ADMIN, MOCK_SESSION, createMockQueryBuilder } from './mockData';

let authListeners = [];

export const SupabaseOffers = {
  auth: {
    getUser: async () => ({ data: { user: { ...MOCK_ADMIN } }, error: null }),
    getSession: async () => ({ data: { session: { ...MOCK_SESSION } }, error: null }),
    signInWithPassword: async ({ email, password }) => {
      const result = { data: { user: { ...MOCK_ADMIN }, session: { ...MOCK_SESSION } }, error: null };
      setTimeout(() => authListeners.forEach((cb) => cb('SIGNED_IN', { ...MOCK_SESSION })), 0);
      return result;
    },
    signOut: async () => {
      authListeners.forEach((cb) => cb('SIGNED_OUT', null));
      return { error: null };
    },
    resetPasswordForEmail: async () => ({ error: null }),
    updateUser: async () => ({ error: null }),
    onAuthStateChange: (cb) => {
      authListeners.push(cb);
      return { data: { subscription: { unsubscribe: () => { authListeners = authListeners.filter((l) => l !== cb); } } } };
    },
  },
  from: (table) => createMockQueryBuilder(table),
  storage: {
    from: () => ({
      upload: async () => ({ data: { path: 'mock/path' }, error: null }),
    }),
  },
};
