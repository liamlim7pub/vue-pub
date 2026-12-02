// 독립 실습용 더미 데이터와 변형 예제 모음.
// 실제 사용자·주문 정보가 아닌 학습용 가상 데이터이며, 기존 화면의 데이터 파일과 연결하지 않는다.
// 아래 변형 예제는 원본 배열을 직접 바꾸지 않고 새 배열·객체를 반환하는 방식을 보여준다.

// ============================================================================
// 1. 원본 더미 데이터: 일반 객체 배열, 중첩 객체, 객체 배열, 원시값 배열
// ============================================================================

// 일반 객체 배열 + 중첩 객체 + 원시값 배열 + 객체 배열의 조합.
// profile.avatarUrl처럼 값이 없을 수 있는 곳은 null로 표현한다.
export const mockUsers = [
  {
    id: 'user-101',
    name: '김민지',
    department: '제품팀',
    role: '기획자',
    status: 'active',
    skills: ['Vue', '접근성', '문서화'],
    profile: {
      nickname: 'minji',
      locale: 'ko-KR',
      avatarUrl: null,
    },
    address: {
      country: 'KR',
      city: '서울',
      postalCode: '04524',
    },
    contacts: [
      { id: 'contact-101-email', type: 'email', value: 'minji@example.test', verified: true },
      { id: 'contact-101-chat', type: 'chat', value: '@minji', verified: false },
    ],
  },
  {
    id: 'user-102',
    name: '이도윤',
    department: '플랫폼팀',
    role: '개발자',
    status: 'active',
    skills: ['Vue', 'TypeScript', '테스트'],
    profile: {
      nickname: 'doyun',
      locale: 'ko-KR',
      avatarUrl: 'https://example.test/avatars/doyun.png',
    },
    address: {
      country: 'KR',
      city: '부산',
      postalCode: '48058',
    },
    contacts: [
      { id: 'contact-102-email', type: 'email', value: 'doyun@example.test', verified: true },
      { id: 'contact-102-chat', type: 'chat', value: '@doyun', verified: true },
    ],
  },
  {
    id: 'user-103',
    name: '박서연',
    department: '고객지원팀',
    role: '상담원',
    status: 'inactive',
    skills: ['상담', '문서화'],
    profile: {
      nickname: 'seoyeon',
      locale: 'ko-KR',
      avatarUrl: null,
    },
    address: {
      country: 'KR',
      city: '인천',
      postalCode: '21999',
    },
    contacts: [
      { id: 'contact-103-email', type: 'email', value: 'seoyeon@example.test', verified: false },
    ],
  },
  {
    id: 'user-104',
    name: '정하늘',
    department: '운영팀',
    role: '운영 담당자',
    status: 'active',
    skills: ['운영', '데이터 분석'],
    profile: {
      nickname: 'haneul',
      locale: 'ko-KR',
      avatarUrl: null,
    },
    address: {
      country: 'KR',
      city: '대전',
      postalCode: '35242',
    },
    contacts: [
      { id: 'contact-104-email', type: 'email', value: 'haneul@example.test', verified: true },
    ],
  },
]

// 상품은 숫자·불리언·null과 중첩된 variants 객체 배열을 함께 갖는다.
export const mockProducts = [
  {
    id: 'product-201',
    name: '기계식 키보드',
    category: '주변기기',
    price: 89000,
    stock: 12,
    active: true,
    discountRate: 10,
    tags: ['키보드', '유선', '인기'],
    variants: [
      { sku: 'KB-BLK', label: '블랙', stock: 7 },
      { sku: 'KB-WHT', label: '화이트', stock: 5 },
    ],
  },
  {
    id: 'product-202',
    name: '무선 마우스',
    category: '주변기기',
    price: 45000,
    stock: 0,
    active: true,
    discountRate: null,
    tags: ['마우스', '무선'],
    variants: [
      { sku: 'MS-GRY', label: '그레이', stock: 0 },
      { sku: 'MS-BLK', label: '블랙', stock: 0 },
    ],
  },
  {
    id: 'product-203',
    name: '4K 모니터',
    category: '디스플레이',
    price: 279000,
    stock: 5,
    active: true,
    discountRate: 5,
    tags: ['모니터', '4K', '인기'],
    variants: [{ sku: 'MN-27', label: '27인치', stock: 5 }],
  },
  {
    id: 'product-204',
    name: '업무용 의자',
    category: '가구',
    price: 199000,
    stock: 3,
    active: false,
    discountRate: 0,
    tags: ['의자', '인체공학'],
    variants: [],
  },
]

// 주문은 customer·shipping·payment 중첩 객체와 items 객체 배열을 갖는다.
// items의 quantity와 unitPrice를 곱해 주문 금액을 계산할 수 있다.
export const mockOrders = [
  {
    id: 'order-301',
    orderNo: 'ORD-2026-0301',
    customer: { id: 'user-101', name: '김민지' },
    status: 'delivered',
    orderedAt: '2026-11-28T09:30:00+09:00',
    items: [
      { productId: 'product-201', name: '기계식 키보드', unitPrice: 89000, quantity: 1 },
      { productId: 'product-202', name: '무선 마우스', unitPrice: 45000, quantity: 2 },
    ],
    shipping: {
      address: { city: '서울', street: '세종대로 1' },
      method: '택배',
      trackingNo: 'TRK-301',
    },
    payment: { method: 'card', status: 'paid', paidAmount: 179000 },
  },
  {
    id: 'order-302',
    orderNo: 'ORD-2026-0302',
    customer: { id: 'user-102', name: '이도윤' },
    status: 'processing',
    orderedAt: '2026-11-29T14:10:00+09:00',
    items: [{ productId: 'product-203', name: '4K 모니터', unitPrice: 279000, quantity: 1 }],
    shipping: {
      address: { city: '부산', street: '중앙대로 10' },
      method: '택배',
      trackingNo: null,
    },
    payment: { method: 'transfer', status: 'paid', paidAmount: 279000 },
  },
  {
    id: 'order-303',
    orderNo: 'ORD-2026-0303',
    customer: { id: 'user-104', name: '정하늘' },
    status: 'pending',
    orderedAt: '2026-11-30T16:45:00+09:00',
    items: [
      { productId: 'product-202', name: '무선 마우스', unitPrice: 45000, quantity: 1 },
      { productId: 'product-201', name: '기계식 키보드', unitPrice: 89000, quantity: 1 },
    ],
    shipping: {
      address: { city: '대전', street: '중앙로 25' },
      method: '직접 수령',
      trackingNo: null,
    },
    payment: { method: 'card', status: 'waiting', paidAmount: 0 },
  },
]

// 원시값 배열은 태그·필터 옵션처럼 객체 필드가 필요 없는 목록에 적합하다.
export const mockSearchTags = ['신규', '인기', '할인', '품절', '인기']

// 객체 안에 월별 수치와 문자열 배열이 들어가는 통계 데이터 예시.
export const mockMonthlyMetrics = [
  {
    month: '2026-09',
    values: { orders: 18, revenue: 1240000 },
    highlights: ['신규 상품', '재구매 증가'],
  },
  { month: '2026-10', values: { orders: 24, revenue: 1860000 }, highlights: ['주말 행사'] },
  {
    month: '2026-11',
    values: { orders: 31, revenue: 2435000 },
    highlights: ['키보드 인기', '신규 회원'],
  },
]

// ============================================================================
// 2. 배열 추출, 검색, 필드 선택과 계산 필드 추가
// ============================================================================

// filter()는 조건에 맞는 객체를 새 배열로 모은다.
// 단, 이 단계만으로는 객체 자체가 복사되지 않으므로 결과 객체를 직접 수정하지 않는다.
export const activeUserSamples = mockUsers.filter((user) => user.status === 'active')

// 생성 결과: ['김민지', '이도윤', '정하늘']
// activeUserSamples.map((user) => user.name)

// find()는 조건을 만족하는 첫 객체 하나를 찾는다. 찾지 못하면 undefined를 반환한다.
export const outOfStockProduct = mockProducts.find((product) => product.stock === 0)

// 생성 결과: { id: 'product-202', name: '무선 마우스', stock: 0, ... }

// map()으로 화면에 필요한 필드만 골라 새로운 객체 배열을 만든다.
export const userListRows = mockUsers.map(({ id, name, department, status }) => ({
  id,
  name,
  department,
  status,
}))

// 생성 결과(첫 데이터):
// { id: 'user-101', name: '김민지', department: '제품팀', status: 'active' }

// map()에서 기존 필드를 복사하고 계산 필드를 덧붙인다.
export const productDisplayRows = mockProducts.map((product) => ({
  ...product,
  formattedPrice: `${product.price.toLocaleString('ko-KR')}원`,
  isAvailable: product.stock > 0 && product.active,
}))

// 생성 결과(첫 데이터에 추가되는 값): { formattedPrice: '89,000원', isAvailable: true }

// ============================================================================
// 3. 원본을 보존하며 일부 객체·필드 수정하기
// ============================================================================

// 1부터 세는 위치(position)의 사용자만 골라 전달받은 필드를 바꾼 새 배열을 만든다.
// map()은 대상 객체만 새로 만들고 나머지 객체는 그대로 유지한다.
// 배열 위치가 범위를 벗어나거나 정수가 아니면 잘못된 입력을 조용히 무시하지 않고 오류를 낸다.
export function updateUserFieldsAt(position, changes) {
  if (!Number.isInteger(position) || position < 1 || position > mockUsers.length) {
    throw new RangeError(`사용자 위치는 1부터 ${mockUsers.length} 사이의 정수여야 합니다.`)
  }

  return mockUsers.map((user, index) => (index === position - 1 ? { ...user, ...changes } : user))
}

// 예제: 첫 번째 객체에서 name, department, role만 변경한다.
export const changedFirstUserFields = updateUserFieldsAt(1, {
  name: '김민지(수정)',
  department: '서비스기획팀',
  role: '서비스 기획 리더',
})

// 생성 결과: changedFirstUserFields[0]의 주요 값
// { id: 'user-101', name: '김민지(수정)', department: '서비스기획팀', role: '서비스 기획 리더' }
// profile, address, contacts, skills 등 전달하지 않은 필드와 나머지 사용자는 유지된다.
// 원본 결과: mockUsers[0].name === '김민지'

// 예제: 3번째 객체처럼 원하는 n번째 객체도 같은 함수를 사용한다.
// JavaScript 배열 인덱스는 0부터 시작하지만, 함수 입력 position은 사람이 세는 1부터 시작한다.
export const changedNthUserFields = updateUserFieldsAt(3, {
  name: '박서연(수정)',
  department: 'CX팀',
  role: '선임 상담원',
})

// 생성 결과: changedNthUserFields[2]의 주요 값
// { id: 'user-103', name: '박서연(수정)', department: 'CX팀', role: '선임 상담원' }
// 원본 결과: mockUsers[2]는 { name: '박서연', department: '고객지원팀', role: '상담원', ... }로 유지된다.

// 특정 객체의 최상위 필드만 변경한다.
// 대상이 아닌 객체는 기존 참조를 유지하고, 수정 대상은 새 객체로 반환한다.
export const changedUserRoleSamples = mockUsers.map((user) =>
  user.id === 'user-103' ? { ...user, role: '선임 상담원' } : user,
)

// 생성 결과: changedUserRoleSamples[2].role === '선임 상담원'
// 원본 결과: mockUsers[2].role === '상담원'

// 전체 사용자의 status 값만 반대로 바꾼 새 배열을 만든다.
// map()이 새 사용자 객체를 만들고, 나머지 필드는 spread로 유지한다.
// 이 예제는 status가 'active' 또는 'inactive'라고 가정한다.
export const usersWithToggledStatus = mockUsers.map((user) => ({
  ...user,
  status: user.status === 'active' ? 'inactive' : 'active',
}))

// 생성 결과: usersWithToggledStatus.map(({ id, status }) => ({ id, status }))
// [
//   { id: 'user-101', status: 'inactive' },
//   { id: 'user-102', status: 'inactive' },
//   { id: 'user-103', status: 'active' },
//   { id: 'user-104', status: 'inactive' },
// ]
// 원본 결과: mockUsers.map(({ status }) => status)
// -> ['active', 'active', 'inactive', 'active']

// 사용자마다 서로 다른 상태를 지정해 불규칙하게 변경하는 예제.
// index 순서나 기존 상태에 따라 일괄 반전하지 않고, id별 변경표를 사용한다.
// 변경표에 없는 id는 기존 status를 유지하므로 새 사용자가 추가되어도 안전하다.
const irregularStatusByUserId = {
  'user-101': 'pending',
  'user-102': 'inactive',
  'user-103': 'active',
  'user-104': 'suspended',
}

export const usersWithIrregularStatuses = mockUsers.map((user) => ({
  ...user,
  status: irregularStatusByUserId[user.id] ?? user.status,
}))

// 생성 결과: usersWithIrregularStatuses.map(({ id, status }) => ({ id, status }))
// [
//   { id: 'user-101', status: 'pending' },
//   { id: 'user-102', status: 'inactive' },
//   { id: 'user-103', status: 'active' },
//   { id: 'user-104', status: 'suspended' },
// ]
// 원본 결과: mockUsers의 status는 ['active', 'active', 'inactive', 'active']로 그대로 유지.

// 중첩 객체의 필드를 바꿀 때는 부모 객체와 수정할 자식 객체를 모두 복사한다.
export const changedUserProfileSamples = mockUsers.map((user) =>
  user.id === 'user-101'
    ? {
        ...user,
        profile: {
          ...user.profile,
          nickname: 'minji-product',
        },
      }
    : user,
)

// 생성 결과: { nickname: 'minji-product', locale: 'ko-KR', avatarUrl: null }
// 원본 결과: mockUsers[0].profile.nickname === 'minji'

// 객체 배열 안에서 id가 일치하는 연락처 하나의 속성을 바꾼다.
// 변경 경로: users 배열 -> user 객체 -> contacts 배열 -> contact 객체.
export const verifiedContactSamples = mockUsers.map((user) =>
  user.id === 'user-101'
    ? {
        ...user,
        contacts: user.contacts.map((contact) =>
          contact.id === 'contact-101-chat' ? { ...contact, verified: true } : contact,
        ),
      }
    : user,
)

// 생성 결과: verifiedContactSamples[0].contacts[1].verified === true
// 원본 결과: mockUsers[0].contacts[1].verified === false

// 원시값 배열에 값을 추가할 때도 기존 배열을 펼쳐 새 배열을 만든다.
export const userWithNewSkillSamples = mockUsers.map((user) =>
  user.id === 'user-104'
    ? {
        ...user,
        skills: [...user.skills, 'Vue'],
      }
    : user,
)

// 생성 결과: userWithNewSkillSamples[3].skills -> ['운영', '데이터 분석', 'Vue']

// 배열에서 특정 원소를 삭제할 때는 filter()로 새 배열을 만든다.
export const usersWithoutDocumentationSkill = mockUsers.map((user) => ({
  ...user,
  skills: user.skills.filter((skill) => skill !== '문서화'),
}))

// 생성 결과: usersWithoutDocumentationSkill[0].skills -> ['Vue', '접근성']
// 원본 결과: mockUsers[0].skills -> ['Vue', '접근성', '문서화']

// ============================================================================
// 4. 중첩 객체 배열 추가·수정·삭제와 조건 검색
// ============================================================================

// 특정 주문의 특정 상품 수량만 바꾸고, 변경된 items로 주문 합계도 다시 계산한다.
export const changedOrderQuantitySamples = mockOrders.map((order) => {
  if (order.id !== 'order-301') return order

  const items = order.items.map((item) =>
    item.productId === 'product-202' ? { ...item, quantity: 3 } : item,
  )

  return {
    ...order,
    items,
    totalAmount: items.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
  }
})

// 생성 결과: order-301의 마우스 수량은 3, totalAmount는 224000.
// 원본 결과: mockOrders[0].items[1].quantity는 2로 유지.

// 객체 배열에 새 상품 행을 추가한다. spread로 기존 항목을 보존하고 새 객체를 덧붙인다.
export const addedOrderItemSamples = mockOrders.map((order) =>
  order.id === 'order-302'
    ? {
        ...order,
        items: [
          ...order.items,
          { productId: 'product-201', name: '기계식 키보드', unitPrice: 89000, quantity: 1 },
        ],
      }
    : order,
)

// 생성 결과: addedOrderItemSamples[1].items.map((item) => item.productId)
// -> ['product-203', 'product-201']

// 객체 배열에서 일부 항목을 제거한다. 원본 주문과 원본 items 배열은 그대로 둔다.
export const removedOrderItemSamples = mockOrders.map((order) =>
  order.id === 'order-301'
    ? {
        ...order,
        items: order.items.filter((item) => item.productId !== 'product-202'),
      }
    : order,
)

// 생성 결과: removedOrderItemSamples[0].items.map((item) => item.name) -> ['기계식 키보드']
// 원본 결과: mockOrders[0].items.length === 2

// 자식 객체 배열의 조건으로 부모 객체를 찾을 때 some()을 사용한다.
export const ordersContainingMonitor = mockOrders.filter((order) =>
  order.items.some((item) => item.productId === 'product-203'),
)

// 생성 결과: ordersContainingMonitor.map((order) => order.orderNo) -> ['ORD-2026-0302']

// 자식 배열에서 조건에 맞는 항목이 모두 남아 있는 부모만 선택할 수도 있다.
export const ordersWithOnlySmallItems = mockOrders.filter((order) =>
  order.items.every((item) => item.unitPrice < 100000),
)

// 생성 결과: ordersWithOnlySmallItems.map((order) => order.orderNo)
// -> ['ORD-2026-0301', 'ORD-2026-0303']

// ============================================================================
// 5. 중첩 데이터 연결(join), 평면화(flatMap), 그룹화와 집계
// ============================================================================

// 주문 상품에 상품 카탈로그의 category를 연결한다.
// 원본 주문은 그대로 두고, 주문과 item을 각각 복사해 화면 전용 행을 만든다.
export const enrichedOrderSamples = mockOrders.map((order) => ({
  ...order,
  items: order.items.map((item) => {
    const product = mockProducts.find((candidate) => candidate.id === item.productId)

    return {
      ...item,
      category: product?.category ?? '분류 없음',
    }
  }),
}))

// 생성 결과: enrichedOrderSamples[0].items[0].category === '주변기기'

// flatMap()은 주문 배열 안의 items를 한 단계 펼쳐 상세 테이블의 행으로 만든다.
export const flattenedOrderItems = mockOrders.flatMap((order) =>
  order.items.map((item) => ({
    orderNo: order.orderNo,
    customerName: order.customer.name,
    orderStatus: order.status,
    ...item,
  })),
)

// 생성 결과(첫 두 행의 주요 값):
// [
//   { orderNo: 'ORD-2026-0301', customerName: '김민지', name: '기계식 키보드', quantity: 1 },
//   { orderNo: 'ORD-2026-0301', customerName: '김민지', name: '무선 마우스', quantity: 2 },
// ]

// reduce()로 상태별 주문을 그룹화한다. 결과는 상태 이름을 key로 갖는 객체다.
export const ordersGroupedByStatus = mockOrders.reduce((groups, order) => {
  groups[order.status] ??= []
  groups[order.status].push(order)
  return groups
}, {})

// 생성 결과: Object.keys(ordersGroupedByStatus) -> ['delivered', 'processing', 'pending']
// ordersGroupedByStatus.delivered.map((order) => order.orderNo) -> ['ORD-2026-0301']

// 중첩 배열의 숫자를 reduce()로 누적해 주문별 합계 행을 만든다.
export const orderTotals = mockOrders.map((order) => ({
  orderNo: order.orderNo,
  customerName: order.customer.name,
  itemCount: order.items.reduce((total, item) => total + item.quantity, 0),
  totalAmount: order.items.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
}))

// 생성 결과:
// [
//   { orderNo: 'ORD-2026-0301', customerName: '김민지', itemCount: 3, totalAmount: 179000 },
//   { orderNo: 'ORD-2026-0302', customerName: '이도윤', itemCount: 1, totalAmount: 279000 },
//   { orderNo: 'ORD-2026-0303', customerName: '정하늘', itemCount: 2, totalAmount: 134000 },
// ]

// 상품을 category로 묶고 stock 합계를 계산한다.
export const stockByCategory = mockProducts.reduce((summary, product) => {
  summary[product.category] = (summary[product.category] ?? 0) + product.stock
  return summary
}, {})

// 생성 결과: { 주변기기: 12, 디스플레이: 5, 가구: 3 }

// ============================================================================
// 6. 정렬, 페이지 구간 추출, 중복 제거, 조회용 객체 변환
// ============================================================================

// sort()는 호출한 배열 자체를 변경한다. 원본을 보존하려면 먼저 복사한다.
export const productsSortedByPrice = [...mockProducts].sort(
  (first, second) => first.price - second.price,
)

// 생성 결과: ['무선 마우스', '기계식 키보드', '업무용 의자', '4K 모니터']
// 원본 순서 유지: mockProducts[0].name === '기계식 키보드'

// slice()는 배열을 수정하지 않고 필요한 구간을 복사해 페이지 단위 샘플을 만든다.
const pageSize = 2
const currentPage = 2
export const secondProductPage = mockProducts.slice(
  (currentPage - 1) * pageSize,
  currentPage * pageSize,
)

// 생성 결과: secondProductPage.map((product) => product.name) -> ['4K 모니터', '업무용 의자']

// Set으로 원시값 배열의 중복을 제거한 다음 다시 배열로 변환한다.
export const uniqueSearchTags = [...new Set(mockSearchTags)]

// 생성 결과: ['신규', '인기', '할인', '품절']

// Object.fromEntries()로 id를 key로 하는 빠른 조회용 인덱스를 만든다.
// 원본 배열을 대체하는 것이 아니라, id로 찾는 작업을 편하게 하는 별도 자료구조다.
export const productsById = Object.fromEntries(mockProducts.map((product) => [product.id, product]))

// 생성 결과: productsById['product-203'].name -> '4K 모니터'

// 월별 중첩 수치 객체에서 원하는 값만 꺼내 차트용 배열을 만든다.
export const monthlyRevenueRows = mockMonthlyMetrics.map(({ month, values }) => ({
  month,
  revenue: values.revenue,
  orderCount: values.orders,
}))

// 생성 결과:
// [
//   { month: '2026-09', revenue: 1240000, orderCount: 18 },
//   { month: '2026-10', revenue: 1860000, orderCount: 24 },
//   { month: '2026-11', revenue: 2435000, orderCount: 31 },
// ]

// 실습할 때는 필요한 원본 또는 결과만 선택해 가져온다.
// 예: import { mockOrders, changedOrderQuantitySamples } from './mockDataTransformationExamples.js'
