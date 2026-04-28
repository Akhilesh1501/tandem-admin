import { createMockQueryBuilder } from './mockData';

export const SupabaseBiz = {
  from: (table) => createMockQueryBuilder(table),
};
