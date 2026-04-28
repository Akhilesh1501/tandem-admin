import { createMockQueryBuilder } from './mockData';

export const SupabaseEmp = {
  from: (table) => createMockQueryBuilder(table),
};
