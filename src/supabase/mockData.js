export const MOCK_ADMIN = { id: 'admin-001', email: 'admin@tandem.com' };
export const MOCK_SESSION = { user: MOCK_ADMIN, token: 'mock-token' };

export const MOCK_OFFERS = [
  { id: 1, offer_uid: 'offer-1', brand_name: 'Pizza Palace', offer_detail: 'Get 20% off on all orders above ₹500.', discount: 20, coupon_code: 'PIZZA20', cate_name: 'Food & Dining', cate_uid: 'cat-1', validity: 'till 31 Dec 2025', created_at: '2025-01-10T10:00:00Z' },
  { id: 2, offer_uid: 'offer-2', brand_name: 'Burger Barn', offer_detail: 'Buy 1 Get 1 Free on weekends.', discount: 50, coupon_code: 'BOGO50', cate_name: 'Food & Dining', cate_uid: 'cat-1', validity: 'till 30 Nov 2025', created_at: '2025-01-12T10:00:00Z' },
  { id: 3, offer_uid: 'offer-3', brand_name: 'StyleHub', offer_detail: 'Flat 30% off on all clothing items.', discount: 30, coupon_code: 'STYLE30', cate_name: 'Fashion', cate_uid: 'cat-2', validity: 'till 15 Jan 2026', created_at: '2025-01-15T10:00:00Z' },
  { id: 4, offer_uid: 'offer-4', brand_name: 'TechZone', offer_detail: '₹1000 off on laptops and tablets.', discount: 10, coupon_code: 'TECH1000', cate_name: 'Electronics', cate_uid: 'cat-3', validity: 'till 28 Feb 2026', created_at: '2025-02-01T10:00:00Z' },
];

export const MOCK_BRANDS = [
  { id: 1, brand_uid: 'brand-1', brand_name: 'Pizza Palace', brand_email: 'contact@pizzapalace.com', brand_phone: '9876543210', brand_type: 'Offline', no_of_stores: 5, address: 'MG Road, Bangalore', brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140048.png', user_name: 'Ravi Kumar', user_email: 'ravi@pizzapalace.com', user_phone: '9876543210' },
  { id: 2, brand_uid: 'brand-2', brand_name: 'StyleHub', brand_email: 'info@stylehub.com', brand_phone: '9123456780', brand_type: 'Online', no_of_stores: 1, address: 'Online', brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140061.png', user_name: 'Priya Shah', user_email: 'priya@stylehub.com', user_phone: '9123456780' },
  { id: 3, brand_uid: 'brand-3', brand_name: 'TechZone', brand_email: 'hello@techzone.com', brand_phone: '9988776655', brand_type: 'Offline', no_of_stores: 12, address: 'Indiranagar, Bangalore', brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140072.png', user_name: 'Amit Joshi', user_email: 'amit@techzone.com', user_phone: '9988776655' },
];

export const MOCK_CATEGORIES = [
  { id: 1, cate_uid: 'cat-1', cate_name: 'Food & Dining', cate_img: 'https://cdn-icons-png.flaticon.com/128/3075/3075977.png', created_at: '2025-01-01T10:00:00Z' },
  { id: 2, cate_uid: 'cat-2', cate_name: 'Fashion', cate_img: 'https://cdn-icons-png.flaticon.com/128/2097/2097969.png', created_at: '2025-01-02T10:00:00Z' },
  { id: 3, cate_uid: 'cat-3', cate_name: 'Electronics', cate_img: 'https://cdn-icons-png.flaticon.com/128/3659/3659899.png', created_at: '2025-01-03T10:00:00Z' },
  { id: 4, cate_uid: 'cat-4', cate_name: 'Travel', cate_img: 'https://cdn-icons-png.flaticon.com/128/201/201623.png', created_at: '2025-01-04T10:00:00Z' },
  { id: 5, cate_uid: 'cat-5', cate_name: 'Health & Wellness', cate_img: 'https://cdn-icons-png.flaticon.com/128/2966/2966327.png', created_at: '2025-01-05T10:00:00Z' },
  { id: 6, cate_uid: 'cat-6', cate_name: 'Entertainment', cate_img: 'https://cdn-icons-png.flaticon.com/128/1110/1110970.png', created_at: '2025-01-06T10:00:00Z' },
];

export const MOCK_STORES = [
  { id: 1, store_name: 'Pizza Palace - MG Road', address: 'MG Road, Bangalore', city: 'Bangalore', zip: '560001', country: 'India' },
  { id: 2, store_name: 'TechZone - Indiranagar', address: 'Indiranagar, Bangalore', city: 'Bangalore', zip: '560038', country: 'India' },
];

export const MOCK_EMP_USERS = [
  { id: 1, emp_id: 'emp-001', emp_name: 'Rahul Sharma', email: 'rahul@company.com', total_saving: 1500, city: 'Bangalore', created_at: '2025-03-01T10:00:00Z' },
  { id: 2, emp_id: 'emp-002', emp_name: 'Neha Gupta', email: 'neha@company.com', total_saving: 2200, city: 'Mumbai', created_at: '2025-03-05T10:00:00Z' },
  { id: 3, emp_id: 'emp-003', emp_name: 'Arjun Mehta', email: 'arjun@company.com', total_saving: 800, city: 'Delhi', created_at: '2025-03-10T10:00:00Z' },
];

export const MOCK_EMP = [
  { id: 1, emp_id: 'emp-001', name: 'Rahul Sharma' },
  { id: 2, emp_id: 'emp-002', name: 'Neha Gupta' },
  { id: 3, emp_id: 'emp-003', name: 'Arjun Mehta' },
];

export const MOCK_BIZ_USERS = [
  { id: 1, biz_name: 'Acme Corp', no_emp: 120, email: 'hr@acme.com', city: 'Bangalore', created_at: '2025-02-15T10:00:00Z' },
  { id: 2, biz_name: 'Globex Ltd', no_emp: 350, email: 'admin@globex.com', city: 'Hyderabad', created_at: '2025-02-20T10:00:00Z' },
  { id: 3, biz_name: 'Initech Solutions', no_emp: 80, email: 'contact@initech.com', city: 'Pune', created_at: '2025-03-01T10:00:00Z' },
];

export function createMockQueryBuilder(table) {
  const state = { table, filters: [], single: false, orderBy: null };

  const resolve = async () => {
    let result = [];
    if (table === 'user_table') result = [{ id: 1, uid: 'admin-001', name: 'Admin' }];
    else if (table === 'offer_detail') result = [...MOCK_OFFERS];
    else if (table === 'brand_profile') result = [...MOCK_BRANDS];
    else if (table === 'product_cate') result = [...MOCK_CATEGORIES];
    else if (table === 'store_location') result = [...MOCK_STORES];
    else if (table === 'emp_user_db') result = [...MOCK_EMP_USERS];
    else if (table === 'emp') result = [...MOCK_EMP];
    else if (table === 'biz_user_db') result = [...MOCK_BIZ_USERS];

    for (const { col, val } of state.filters) {
      result = result.filter((r) => r[col] == val);
    }
    if (state.orderBy) {
      result.sort((a, b) => state.orderBy.asc
        ? (a[state.orderBy.col] > b[state.orderBy.col] ? 1 : -1)
        : (a[state.orderBy.col] < b[state.orderBy.col] ? 1 : -1));
    }
    if (state.single) return { data: result[0] ?? null, error: null };
    return { data: result, error: null };
  };

  const builder = {
    select: () => builder,
    eq: (col, val) => { state.filters.push({ col, val }); return builder; },
    order: (col, opts) => { state.orderBy = { col, asc: opts?.ascending ?? true }; return builder; },
    textSearch: (col, val) => {
      const lower = val.toLowerCase();
      return {
        then: (r) => resolve().then(({ data }) => r({
          data: data.filter(item => Object.values(item).some(v => String(v).toLowerCase().includes(lower))),
          error: null,
        })),
      };
    },
    single: () => { state.single = true; return resolve(); },
    insert: async () => ({ data: [{}], error: null }),
    update: () => builder,
    delete: () => ({
      eq: () => ({ eq: () => ({ error: null }), error: null }),
      error: null,
    }),
    then: (r) => resolve().then(r),
  };

  return builder;
}
