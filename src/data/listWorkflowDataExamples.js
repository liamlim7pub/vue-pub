import sourceRequestRecords from './listWorkflowRecords.js'

// 이 파일은 데이터 가공 방법을 연습하기 위한 예제 모음이다.
// 원본 배열을 가져와서 사용하지만, 원본 배열이나 원본 객체를 직접 수정하지 않는다.
export const sourceRecords = sourceRequestRecords

// 예제 1: filter()로 조건에 맞는 데이터만 찾고, map()으로 필요한 필드만 남긴다.
// filter()만 하면 새 배열 안에 원본 객체 참조가 들어간다.
// 여기서는 map()으로 새 객체를 만들기 때문에 결과 객체의 변경이 원본에 영향을 주지 않는다.
export const completedRequestSamples = sourceRecords
  .filter((record) => record.status === '완료')
  .slice(0, 3)
  .map(({ requestNo, user, title }) => ({
    requestNo,
    user,
    title,
  }))

// 생성 결과 예시:
// [
//   { requestNo: 'REQ-2026-013', user: '최지훈', title: '권한 안내 문구 수정' },
//   { requestNo: 'REQ-2026-009', user: '한유진', title: '결제 내역 검색 개선' },
//   { requestNo: 'REQ-2026-005', user: '문채원', title: '키보드 탐색 개선' },
// ]

// 예제 2: map()과 spread 문법으로 원본 필드는 보존하고 새 필드를 덧붙인다.
// 앞의 두 건만 잘라서 변형하므로 작은 샘플 데이터가 필요할 때도 활용할 수 있다.
export const requestRecordsWithExtraFields = sourceRecords.slice(0, 2).map((record) => ({
  ...record,
  requestedDate: record.requestedAt.slice(0, 10),
  titleLength: record.title.length,
}))

// 생성 결과 예시(첫 번째 데이터에서 추가되는 값):
// {
//   id: 1,
//   requestNo: 'REQ-2026-016',
//   requestedDate: '2026-11-25',
//   titleLength: 54,
//   ...기본 데이터의 나머지 필드
// }
// 두 번째 데이터의 추가 필드: requestedDate '2026-11-24', titleLength 46

// 예제 3: 일부 필드만 바꿔 원본과 비슷한 테스트 시나리오를 만든다.
// 새 id와 요청 번호를 부여하므로 원본과 합쳐도 목록의 key가 중복되지 않는다.
// spread 뒤에 쓴 status와 owner가 원본 값을 덮어쓰고, 나머지 필드는 원본 값을 유지한다.
const scenarioStatuses = ['대기', '진행 중', '검토 중']
const scenarioOwners = ['서연', '지훈', '하늘']

export const changedScenarioSamples = sourceRecords.slice(0, 3).map((record, index) => ({
  ...record,
  id: record.id + 1000,
  requestNo: `TEST-${String(index + 1).padStart(3, '0')}`,
  status: scenarioStatuses[index],
  owner: scenarioOwners[index],
}))

// 생성 결과 예시(가공 후 첫 번째 데이터의 주요 필드):
// {
//   id: 1001,                         // 원본 id 1과 겹치지 않게 변경
//   requestNo: 'TEST-001',            // 테스트 데이터임을 구분
//   title: '신규 회원의 첫 방문 대시보드에서 개인화 추천 콘텐츠와 주요 기능을 한눈에 찾도록 화면 구성 개선',
//   status: '대기',                   // 지정한 필드만 변경
//   owner: '서연',                    // 지정한 필드만 변경
// }

// 예제 4: reduce()로 부서와 상태 두 기준으로 그룹화해 중첩 배열을 만든다.
// 결과 형태는 부서 배열 -> 상태 배열 -> 요청 records 배열이다.
// 그룹의 records에는 원본 객체 대신 필요한 필드만 복사한 새 객체를 넣는다.
const departmentGroups = sourceRecords.reduce((groups, record) => {
  let departmentGroup = groups.find((group) => group.department === record.department)

  if (!departmentGroup) {
    departmentGroup = {
      department: record.department,
      statuses: [],
    }
    groups.push(departmentGroup)
  }

  let statusGroup = departmentGroup.statuses.find((group) => group.status === record.status)

  if (!statusGroup) {
    statusGroup = {
      status: record.status,
      records: [],
    }
    departmentGroup.statuses.push(statusGroup)
  }

  statusGroup.records.push({
    id: record.id,
    requestNo: record.requestNo,
    title: record.title,
    owner: record.owner,
  })

  return groups
}, [])

export const requestsGroupedByDepartmentAndStatus = departmentGroups

// 생성 결과 예시(전체 중 일부):
// [
//   {
//     department: '제품팀',
//     statuses: [
//       {
//         status: '검토 중',
//         records: [
//           {
//             id: 1,
//             requestNo: 'REQ-2026-016',
//             title: '신규 회원의 첫 방문 대시보드에서 개인화 추천 콘텐츠와 주요 기능을 한눈에 찾도록 화면 구성 개선',
//             owner: '민지',
//           },
//           { id: 13, requestNo: 'REQ-2026-004', title: '검색 조건 저장', owner: '서연' },
//           { id: 17, requestNo: 'REQ-2026-017', title: '검색 결과 정렬 기준 추가', owner: '민지' },
//         ],
//       },
//       { status: '대기', records: [...] },
//       { status: '진행 중', records: [{ id: 30, requestNo: 'REQ-2026-030', ... }] },
//     ],
//   },
//   { department: '플랫폼팀', statuses: [...] },
// ]

// 예제 5: 중첩 배열을 flatMap()으로 다시 평면 목록으로 펼친다.
// 각 요청에 상위 그룹의 부서와 상태를 붙여, 테이블이나 검색 결과에서 바로 쓸 수 있게 한다.
export const flattenedGroupedRequestSamples = requestsGroupedByDepartmentAndStatus
  .flatMap((departmentGroup) =>
    departmentGroup.statuses.flatMap((statusGroup) =>
      statusGroup.records.map((record) => ({
        ...record,
        department: departmentGroup.department,
        status: statusGroup.status,
      })),
    ),
  )
  .slice(0, 3)

// 생성 결과 예시:
// [
//   {
//     id: 1,
//     requestNo: 'REQ-2026-016',
//     title: '신규 회원의 첫 방문 대시보드에서 개인화 추천 콘텐츠와 주요 기능을 한눈에 찾도록 화면 구성 개선',
//     owner: '민지',
//     department: '제품팀',
//     status: '검토 중',
//   },
//   {
//     id: 13,
//     requestNo: 'REQ-2026-004',
//     title: '검색 조건 저장',
//     owner: '서연',
//     department: '제품팀',
//     status: '검토 중',
//   },
//   { id: 17, requestNo: 'REQ-2026-017', department: '제품팀', status: '검토 중', ... },
// ]

// 예제 6: 중첩 그룹에서 부서별 건수와 상태 이름만 뽑아 요약 데이터를 만든다.
// 상세 요청 목록이 필요 없는 통계 카드나 차트에는 이런 요약 구조를 사용할 수 있다.
export const departmentRequestSummaries = requestsGroupedByDepartmentAndStatus.map(
  ({ department, statuses }) => ({
    department,
    requestCount: statuses.reduce((total, group) => total + group.records.length, 0),
    statusNames: statuses.map((group) => group.status),
  }),
)

// 생성 결과 예시(첫 두 부서):
// [
//   {
//     department: '제품팀',
//     requestCount: 7,
//     statusNames: ['검토 중', '대기', '진행 중'],
//   },
//   {
//     department: '플랫폼팀',
//     requestCount: 5,
//     statusNames: ['진행 중', '대기', '완료'],
//   },
// ]

// 예제 7: sort()는 원본 배열을 직접 바꾸므로, 먼저 복사한 뒤 정렬한다.
// 제목이 긴 순서대로 정렬한 상위 세 건을 말줄임 UI 테스트에 활용할 수 있다.
export const longestTitleSamples = [...sourceRecords]
  .sort((first, second) => second.title.length - first.title.length)
  .slice(0, 3)
  .map(({ requestNo, title }) => ({
    requestNo,
    title,
    titleLength: title.length,
  }))

// 생성 결과 예시(제목 길이가 긴 데이터부터):
// [
//   {
//     requestNo: 'REQ-2026-016',
//     title: '신규 회원의 첫 방문 대시보드에서 개인화 추천 콘텐츠와 주요 기능을 한눈에 찾도록 화면 구성 개선',
//     titleLength: 54,
//   },
//   {
//     requestNo: 'REQ-2026-032',
//     title: '모바일 환경에서 화면 너비를 초과하는 긴 요청 제목과 주요 정보를 확인하기 쉽도록 표 개선',
//     titleLength: 50,
//   },
//   {
//     requestNo: 'REQ-2026-040',
//     title: '키보드 탐색 순서와 스크린리더 안내를 포함한 접근성 점검 결과를 부서별 보고서로 내보내기',
//     titleLength: 49,
//   },
// ]

// export 이름을 가져와 화면이나 실습 코드에서 원하는 데이터 유형만 선택해서 사용한다.
// 예: import { requestsGroupedByDepartmentAndStatus } from './listWorkflowDataExamples.js'
// 예: import { changedScenarioSamples } from './listWorkflowDataExamples.js'

// ---------------------------------------------------------------------------
// 객체 안에 객체와 객체 배열이 들어 있는 중첩 데이터 예제
// ---------------------------------------------------------------------------

// 예제 8: 평면 요청 데이터 한 건에 requester 객체, comments 객체 배열,
// 각 comment 안에 replies 객체 배열, attachments 객체 배열을 더한다.
// 결과 구조: 요청 배열 -> 요청 객체 -> comments 배열 -> comment 객체 -> replies 배열.
// 앞의 네 건만 사용해 중첩 구조를 눈으로 확인하기 쉽게 한다.
export const nestedRequestRecords = sourceRecords.slice(0, 4).map((record, index) => ({
  ...record,
  requester: {
    name: record.user,
    department: record.department,
  },
  comments: [
    {
      id: `C-${record.id}-1`,
      author: {
        name: record.user,
        role: '요청자',
      },
      message: `${record.title} 관련 일정을 공유합니다.`,
      createdAt: record.requestedAt,
      replies: [
        {
          id: `R-${record.id}-1`,
          author: {
            name: record.owner,
            role: '담당자',
          },
          message: '확인했습니다. 일정에 반영하겠습니다.',
        },
      ],
    },
    {
      id: `C-${record.id}-2`,
      author: {
        name: record.owner,
        role: '담당자',
      },
      message: '검토 자료를 첨부했습니다.',
      createdAt: record.requestedAt,
      replies: [],
    },
  ],
  attachments:
    index % 2 === 0
      ? [
          {
            id: `A-${record.id}-1`,
            name: `${record.requestNo}-검토자료.pdf`,
            type: 'application/pdf',
            sizeKb: 128 + index,
          },
        ]
      : [],
}))

// 생성 결과 예시(첫 번째 요청의 일부):
// {
//   id: 1,
//   requestNo: 'REQ-2026-016',
//   requester: { name: '김민지', department: '제품팀' },
//   comments: [
//     {
//       id: 'C-1-1',
//       author: { name: '김민지', role: '요청자' },
//       message: '신규 회원의 첫 방문 대시보드에서 개인화 추천 콘텐츠와 주요 기능을 한눈에 찾도록 화면 구성 개선 관련 일정을 공유합니다.',
//       replies: [
//         {
//           id: 'R-1-1',
//           author: { name: '민지', role: '담당자' },
//           message: '확인했습니다. 일정에 반영하겠습니다.',
//         },
//       ],
//     },
//     { id: 'C-1-2', author: { name: '민지', role: '담당자' }, replies: [], ... },
//   ],
//   attachments: [
//     {
//       id: 'A-1-1',
//       name: 'REQ-2026-016-검토자료.pdf',
//       type: 'application/pdf',
//       sizeKb: 128,
//     },
//   ],
//   ...기본 요청 필드
// }

// 예제 9: 중첩된 객체의 한 필드만 바꾼다.
// 최상위 요청 객체뿐 아니라 requester 객체도 복사한다.
// requester를 복사하지 않고 requester.department를 직접 대입하면 원본 중첩 데이터가 바뀐다.
export const changedRequesterSamples = nestedRequestRecords.map((record) =>
  record.id === 1
    ? {
        ...record,
        requester: {
          ...record.requester,
          department: '서비스기획팀',
        },
      }
    : record,
)

// 생성 결과 예시:
// 변경 전: { name: '김민지', department: '제품팀' }
// 변경 후: { name: '김민지', department: '서비스기획팀' }
// nestedRequestRecords의 requester.department는 계속 '제품팀'이다.

// 예제 10: comments 배열 중 특정 comment 객체 하나의 message만 수정한다.
// 요청 배열 -> 요청 객체 -> comments 배열 -> 대상 comment 객체 순서로 복사한다.
export const changedCommentSamples = nestedRequestRecords.map((record) =>
  record.id === 1
    ? {
        ...record,
        comments: record.comments.map((comment) =>
          comment.id === 'C-1-2'
            ? {
                ...comment,
                message: '최신 검토 자료를 첨부했습니다.',
              }
            : comment,
        ),
      }
    : record,
)

// 생성 결과 예시:
// changedCommentSamples[0].comments[1].message === '최신 검토 자료를 첨부했습니다.'
// nestedRequestRecords[0].comments[1].message === '검토 자료를 첨부했습니다.' (원본 유지)

// 예제 11: 특정 comment 안의 replies 배열에 답글 객체를 추가한다.
// 변경 경로에 있는 요청 객체, comments 배열, comment 객체, replies 배열을 각각 새로 만든다.
export const addedReplySamples = nestedRequestRecords.map((record) =>
  record.id === 1
    ? {
        ...record,
        comments: record.comments.map((comment) =>
          comment.id === 'C-1-1'
            ? {
                ...comment,
                replies: [
                  ...comment.replies,
                  {
                    id: 'R-1-2',
                    author: {
                      name: '김민지',
                      role: '요청자',
                    },
                    message: '확인 감사합니다.',
                  },
                ],
              }
            : comment,
        ),
      }
    : record,
)

// 생성 결과 예시:
// addedReplySamples[0].comments[0].replies:
// [
//   { id: 'R-1-1', author: { name: '민지', role: '담당자' }, message: '확인했습니다. 일정에 반영하겠습니다.' },
//   { id: 'R-1-2', author: { name: '김민지', role: '요청자' }, message: '확인 감사합니다.' },
// ]
// 원본 nestedRequestRecords[0].comments[0].replies에는 R-1-1만 남는다.

// 예제 12: 부모 요청 하나에 새 comment를 추가한다.
// 기존 comments 배열을 펼쳐 새 배열을 만들고, 새 comment 객체를 끝에 추가한다.
export const addedCommentSamples = nestedRequestRecords.map((record) =>
  record.id === 2
    ? {
        ...record,
        comments: [
          ...record.comments,
          {
            id: 'C-2-3',
            author: {
              name: '도윤',
              role: '담당자',
            },
            message: '필터 동작을 추가로 확인하겠습니다.',
            createdAt: '2026-12-02 10:00',
            replies: [],
          },
        ],
      }
    : record,
)

// 생성 결과 예시:
// addedCommentSamples[1].comments.map(({ id }) => id)
// 결과: ['C-2-1', 'C-2-2', 'C-2-3']

// 예제 13: 조건에 맞는 comment만 남기거나, comment 하나를 제거한다.
// 안쪽 배열을 filter()하고 새 부모 객체에 연결하면 다른 요청과 원본 배열은 그대로 보존된다.
export const commentsByRequesterSamples = nestedRequestRecords.map((record) => ({
  ...record,
  comments: record.comments.filter((comment) => comment.author.role === '요청자'),
}))

export const removedCommentSamples = nestedRequestRecords.map((record) =>
  record.id === 1
    ? {
        ...record,
        comments: record.comments.filter((comment) => comment.id !== 'C-1-2'),
      }
    : record,
)

// 생성 결과 예시:
// commentsByRequesterSamples[0].comments.map(({ id }) => id) -> ['C-1-1']
// removedCommentSamples[0].comments.map(({ id }) => id) -> ['C-1-1']

// 예제 14: 객체 배열 안의 중첩 필드를 기준으로 바깥 요청을 검색한다.
// some()은 하나라도 조건을 만족하는 comment가 있는지 확인할 때 사용한다.
export const requestsWithUnansweredComments = nestedRequestRecords.filter((record) =>
  record.comments.some((comment) => comment.replies.length === 0),
)

// 생성 결과 예시:
// requestsWithUnansweredComments.map(({ requestNo }) => requestNo)
// 결과: ['REQ-2026-016', 'REQ-2026-015', 'REQ-2026-014', 'REQ-2026-013']

// 예제 15: 중첩 객체 배열을 flatMap()으로 평면화하면서 부모 요청 정보를 자식에 붙인다.
// 댓글 테이블처럼 댓글 하나를 한 행으로 표시할 때 사용할 수 있다.
export const flattenedCommentSamples = nestedRequestRecords
  .flatMap((record) =>
    record.comments.map((comment) => ({
      requestNo: record.requestNo,
      requestTitle: record.title,
      commentId: comment.id,
      author: comment.author.name,
      message: comment.message,
      replyCount: comment.replies.length,
    })),
  )
  .slice(0, 3)

// 생성 결과 예시:
// [
//   {
//     requestNo: 'REQ-2026-016',
//     commentId: 'C-1-1',
//     author: '김민지',
//     replyCount: 1,
//     ...요청 제목과 댓글 내용
//   },
//   {
//     requestNo: 'REQ-2026-016',
//     commentId: 'C-1-2',
//     author: '민지',
//     replyCount: 0,
//     ...요청 제목과 댓글 내용
//   },
//   { requestNo: 'REQ-2026-015', commentId: 'C-2-1', author: '이도윤', replyCount: 1, ... },
// ]

// 예제 16: 자식 배열의 개수를 reduce()로 합쳐 부모별 요약을 만든다.
// 원본 댓글 전체를 화면에 전달하지 않고 댓글 수 같은 숫자만 보여줄 때 유용하다.
export const nestedRequestSummaries = nestedRequestRecords.map((record) => ({
  requestNo: record.requestNo,
  commentCount: record.comments.length,
  replyCount: record.comments.reduce((total, comment) => total + comment.replies.length, 0),
  attachmentCount: record.attachments.length,
}))

// 생성 결과 예시:
// [
//   { requestNo: 'REQ-2026-016', commentCount: 2, replyCount: 1, attachmentCount: 1 },
//   { requestNo: 'REQ-2026-015', commentCount: 2, replyCount: 1, attachmentCount: 0 },
//   { requestNo: 'REQ-2026-014', commentCount: 2, replyCount: 1, attachmentCount: 1 },
//   { requestNo: 'REQ-2026-013', commentCount: 2, replyCount: 1, attachmentCount: 0 },
// ]

// 예제 17: 중첩된 첨부 파일 객체의 표시 필드만 추가한다.
// 첨부 파일이 없는 요청은 빈 배열을 그대로 유지하고, 있는 요청의 배열과 객체만 새로 만든다.
export const attachmentsWithDisplaySize = nestedRequestRecords.map((record) => ({
  ...record,
  attachments: record.attachments.map((attachment) => ({
    ...attachment,
    displaySize: `${attachment.sizeKb} KB`,
  })),
}))

// 생성 결과 예시:
// attachmentsWithDisplaySize[0].attachments[0]
// {
//   id: 'A-1-1',
//   name: 'REQ-2026-016-검토자료.pdf',
//   type: 'application/pdf',
//   sizeKb: 128,
//   displaySize: '128 KB',
// }
