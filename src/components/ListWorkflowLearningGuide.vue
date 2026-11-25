<script setup>
defineOptions({ name: 'ListWorkflowLearningGuide' })

const props = defineProps({
  step: {
    type: Number,
    required: true,
  },
})

const guides = {
  1: {
    title: '기본 틀부터 세우는 이유',
    intro:
      '첫 단계에서는 데이터를 다루기 전에 화면의 정보 구조와 읽는 순서를 정합니다. 뼈대를 먼저 만들면 다음 단계에서 기능을 추가해도 화면의 목적과 배치가 흔들리지 않습니다.',
    steps: [
      {
        title: '화면의 읽는 순서를 시맨틱 구조로 표현합니다',
        description:
          '페이지 제목은 h1 하나로 두고, 화면 소개와 상단 작업을 header 안에 묶습니다. 단계 이동은 별도의 navigation 컴포넌트로 제공해 사용자가 현재 위치와 다음 학습 단계를 파악하게 합니다. 의미 있는 HTML 요소를 사용하면 화면 모양뿐 아니라 보조 기술이 읽을 문서 구조도 함께 설계할 수 있습니다.',
        code: `<header>
  <h1>업무 요청 관리</h1>
  <ListWorkflowActions />
</header>`,
      },
      {
        title: '반복될 상단 작업을 독립 컴포넌트로 둡니다',
        description:
          '내보내기, 기간 설정, 담당자 선택은 목록 화면에서 반복될 공통 작업이므로 ListWorkflowActions.vue로 분리합니다. 화면마다 버튼과 다이얼로그를 다시 만들지 않아도 되고, 포커스 복귀나 알림 같은 동작도 한 곳에서 일관되게 관리할 수 있습니다.',
      },
      {
        title: '완성 전에도 최종 화면의 영역을 미리 보여줍니다',
        description:
          '중앙 카드와 세 개의 미리보기 영역은 검색 조건, 요청 테이블, 페이지 이동·작업 영역이 들어갈 자리를 보여줍니다. 이 단계에서 v-row와 v-col로 반응형 배치까지 확인하면 이후 기능 구현과 레이아웃 작업을 분리해 학습할 수 있습니다.',
      },
      {
        title: '한 번에 완성하지 않고 단계별 결과를 연결합니다',
        description:
          '각 단계는 별도의 라우트로 유지하고 하단 이동 버튼으로 다음 단계에 연결합니다. 따라서 현재 화면이 어디까지 만들어졌는지 비교할 수 있고, 앞 단계의 단순한 레이아웃을 보존한 채 다음 기능을 추가하는 과정을 되짚을 수 있습니다.',
        code: `<ListWorkflowStepNav :current-step="1" />
...
<v-btn to="/examples/list-workflow/step-2">2단계로 이동</v-btn>`,
      },
    ],
    accessibility: [
      {
        title: '랜드마크와 제목 계층으로 화면 구조를 전달합니다',
        detail:
          'header와 h1은 화면의 시작과 주제를 나타내고, 단계 내비게이션에는 고유한 이름과 현재 단계 표시가 있습니다. 보조 기술 사용자는 화면을 순서대로 훑지 않고도 주요 영역과 현재 위치를 파악할 수 있습니다.',
      },
      {
        title: '조작 요소는 목적이 분명한 네이티브 컨트롤을 사용합니다',
        detail:
          '이동에는 링크, 동작에는 버튼을 사용하고 아이콘만 있는 컨트롤에는 접근 가능한 이름을 제공합니다. 링크와 버튼의 기본 키보드 조작을 유지해 마우스에만 의존하지 않습니다.',
      },
      {
        title: '반응형 배치에서도 콘텐츠 순서를 유지합니다',
        detail:
          '좁은 화면에서는 영역을 세로로 재배치하지만 DOM의 읽기 순서는 제목, 액션, 본문 순서로 유지합니다. 색이나 위치만으로 영역의 의미를 구분하지 않고 텍스트 제목도 함께 둡니다.',
      },
    ],
    keyPoints: [
      {
        label: '구조를 먼저 설계합니다.',
        detail: '제목, 상단 액션, 본문, 단계 이동의 역할을 구분합니다.',
      },
      {
        label: '공통 UI는 재사용합니다.',
        detail: '반복되는 작업을 컴포넌트로 분리해 중복과 동작 차이를 줄입니다.',
      },
      {
        label: '한 단계에 한 가지 목표를 둡니다.',
        detail: '기본 골격이 안정된 다음에 검색·표·상호작용을 추가합니다.',
      },
    ],
    presentation:
      '“먼저 시맨틱 제목과 화면 영역을 정하고, 반복되는 액션은 공통 컴포넌트로 분리했습니다. 단계 내비게이션은 현재 위치도 보조 기술에 전달합니다. 실제 목록 기능은 아직 넣지 않아 다음 단계에서 구조가 어떻게 확장되는지 비교할 수 있습니다.”',
  },
  2: {
    title: '검색과 표를 연결하는 과정',
    intro:
      '두 번째 단계에서는 목업 데이터를 실제 목록처럼 렌더링하고, 검색·담당자·기간 조건이 결과에 반영되게 만듭니다. 입력값 자체와 화면에 보여줄 결과를 분리하는 것이 핵심입니다.',
    steps: [
      {
        title: '화면 데이터와 화면 마크업을 분리합니다',
        description:
          '요청 데이터는 listWorkflowRecords.js에 두고, 화면에서는 v-for로 행을 생성합니다. 각 행에 고유한 record.id를 key로 사용하면 Vue가 행의 추가·삭제·변경을 안정적으로 추적하고, 데이터와 템플릿의 역할도 분명해집니다.',
        code: `<tr v-for="record in filteredRecords" :key="record.id">
  <th scope="row">{{ record.requestNo }}</th>
  <td>{{ record.user }}</td>
</tr>`,
      },
      {
        title: '원본 목록은 유지하고 computed로 결과를 계산합니다',
        description:
          '검색어와 필터 값은 ref로 저장하고, filteredRecords는 computed에서 원본 목록을 조건에 맞게 걸러냅니다. 사용자가 값을 바꾸면 결과가 자동 갱신되며 원본 데이터를 덮어쓰지 않으므로 조건을 지우거나 바꿔도 전체 데이터를 잃지 않습니다. 검색 전에 공백을 제거하고 소문자화해 입력 방식에 따른 검색 차이도 줄입니다.',
        code: `const searchQuery = ref('')
const filteredRecords = computed(() =>
  requestRecords.filter((record) =>
    record.title.toLocaleLowerCase('ko-KR').includes(
      searchQuery.value.trim().toLocaleLowerCase('ko-KR'),
    ),
  ),
)`,
      },
      {
        title: '자식 입력 컴포넌트와 부모 상태를 연결합니다',
        description:
          'ListWorkflowSearchBar는 defineModel을 사용하므로 부모에서 v-model로 검색어를 전달하면 입력과 부모 상태가 양방향으로 동기화됩니다. 담당자와 기간은 ListWorkflowActions가 owner-change, period-change 이벤트를 emit하고, 이 페이지가 이벤트를 받아 필터 상태를 갱신합니다. 즉, 입력 UI는 분리하되 어떤 결과를 보여줄지는 페이지가 소유합니다.',
        code: `<ListWorkflowSearchBar v-model="searchQuery" />
<ListWorkflowActions
  @owner-change="ownerFilter = $event"
  @period-change="periodFilter = $event"
/>`,
      },
      {
        title: '표의 의미와 긴 콘텐츠의 표시 방식을 함께 정합니다',
        description:
          'caption은 표의 목적을 설명하고, 열 제목에는 scope="col", 각 행의 대표 요청 번호에는 scope="row"를 지정합니다. 검색 결과가 없을 때는 상태 메시지를 보여 주며, 긴 제목은 한 줄 말줄임으로 행 높이를 일정하게 유지하되 title 속성으로 전체 문구를 확인할 수 있게 합니다.',
      },
      {
        title: '스크롤 영역을 표에 한정합니다',
        description:
          'v-table에 높이 420px을 지정해 데이터가 늘어나도 화면 전체가 지나치게 길어지지 않게 합니다. sticky 헤더는 사용하지 않아 헤더와 행이 서로 겹치는 문제를 피하고, 사용자는 표 안에서 목록을 스크롤합니다.',
        code: `<v-table height="420">
  <caption>업무 요청 번호, 사용자, 제목 ...</caption>
  ...
</v-table>`,
      },
    ],
    accessibility: [
      {
        title: 'caption과 행·열 제목으로 표의 관계를 설명합니다',
        detail:
          'caption은 표 전체의 목적을 제공하고 scope="col"과 scope="row"는 데이터 셀이 어느 열과 행에 속하는지 연결합니다. 화면 낭독기 사용자가 셀을 이동할 때 헤더 맥락을 이해하는 데 도움이 됩니다.',
      },
      {
        title: '검색 입력에 보이는 label을 제공합니다',
        detail:
          '요청 검색 필드는 label="요청 검색"으로 이름을 갖고, placeholder는 입력 가능한 값의 예를 보충합니다. placeholder만 레이블로 쓰지 않아 입력 전후에도 필드의 목적을 알 수 있습니다.',
      },
      {
        title: '빈 결과도 상태 메시지로 알립니다',
        detail:
          '결과가 없을 때 role="status"로 안내해 검색 결과 영역의 변화를 보조 기술이 감지할 수 있게 합니다. 사용자가 조건을 바꿔야 하는 상황을 단순히 빈 표만 보여주는 것보다 명확히 전달합니다.',
      },
      {
        title: '말줄임은 화면 표시만 줄이고 실제 텍스트는 보존합니다',
        detail:
          'CSS ellipsis는 제목을 시각적으로 한 줄로 제한하지만 전체 문자열은 DOM에 남아 있습니다. title 속성은 포인터 사용자에게 보조 정보를 제공하며, 화면 낭독기는 말줄임된 점 세 개가 아니라 실제 제목 텍스트를 읽습니다.',
      },
    ],
    keyPoints: [
      {
        label: '입력 상태와 결과 목록을 분리합니다.',
        detail: 'ref는 사용자의 조건, computed는 그 조건으로 계산한 화면 결과입니다.',
      },
      {
        label: '접근 가능한 표 구조를 작성합니다.',
        detail: 'caption과 scope를 통해 셀의 의미와 행·열 관계를 전달합니다.',
      },
      {
        label: '레이아웃 제약은 콘텐츠에 맞게 둡니다.',
        detail: '표 높이는 제한하되 긴 제목은 생략 표시와 전체 제목 확인 수단을 함께 제공합니다.',
      },
    ],
    presentation:
      '“검색창과 필터의 값은 부모 화면에서 관리하고, computed가 원본 목록을 필터링해 표에 보여줍니다. caption과 행·열 제목을 지정해 화면 낭독기에도 표의 구조를 전달하고, 검색 결과가 비어 있을 때는 상태 메시지를 제공합니다.”',
  },
  3: {
    title: '선택 상태와 페이지 이동을 설계하는 과정',
    intro:
      '세 번째 단계에서는 한 번에 다루기 어려운 목록을 페이지 단위로 나누고, 체크박스 선택과 하단 작업을 연결합니다. 선택 범위와 필터 변경 시의 상태 정리를 명확히 해야 잘못된 대량 작업을 예방할 수 있습니다.',
    steps: [
      {
        title: '페이지 크기와 현재 페이지에서 보일 행을 계산합니다',
        description:
          'pageSize를 10으로 정하고 page를 ref로 관리합니다. visibleRecords는 (현재 페이지 - 1) × 페이지 크기부터 잘라낸 결과이며, 페이지 수는 전체 결과 수를 페이지 크기로 나눈 뒤 올림합니다. 데이터 목록은 그대로 두고, 화면에 보여줄 구간만 계산합니다.',
        code: `const pageCount = computed(() =>
  Math.max(1, Math.ceil(filteredRecords.value.length / pageSize)),
)
const visibleRecords = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredRecords.value.slice(start, start + pageSize)
})`,
      },
      {
        title: '선택 상태는 행 ID로 저장하고 현재 페이지 범위를 분리합니다',
        description:
          'selectedIds에는 선택한 행의 id만 저장합니다. 행 체크박스는 해당 id를 추가하거나 제거하고, 헤더 체크박스는 visibleRecords에 대해서만 전체 선택·해제를 수행합니다. 따라서 현재 페이지에서 모두 선택해도 다른 페이지의 선택을 실수로 지우지 않습니다.',
      },
      {
        title: '전체 선택·일부 선택 상태를 화면과 접근성에 전달합니다',
        description:
          '현재 페이지의 행이 모두 선택되었는지와 일부만 선택되었는지를 각각 계산합니다. 헤더 체크박스는 checked와 indeterminate로 두 상태를 표현하고, aria-label은 선택 상태에 따라 “현재 페이지 요청 모두 선택” 또는 “현재 페이지 선택 해제”로 바꿔 조작 목적을 알려줍니다.',
      },
      {
        title: '필터가 바뀌면 페이지와 선택을 초기화합니다',
        description:
          '검색어·담당자·기간이 바뀌면 watch가 페이지를 1로 되돌리고 선택 ID를 비웁니다. 필터링 전의 마지막 페이지가 새 결과에는 존재하지 않거나, 화면에서 사라진 행이 계속 대량 작업 대상으로 남는 상황을 막기 위한 정책입니다.',
      },
      {
        title: '선택 수와 가능한 작업을 항상 함께 보여줍니다',
        description:
          '하단 영역은 현재 선택 개수를 표시하고, 선택한 항목이 없으면 작업 버튼을 disabled로 만듭니다. 예제 버튼은 실제 서버 데이터를 변경하지 않고 snackbar로 안내해, 화면 상호작용과 실제 업무 처리가 분리되어 있음을 드러냅니다.',
      },
    ],
    accessibility: [
      {
        title: '체크박스에 행별로 구별되는 이름을 제공합니다',
        detail:
          '각 체크박스의 aria-label에 요청 번호를 넣어 어떤 요청을 선택하는지 알 수 있게 합니다. 헤더 체크박스도 현재 페이지 전체를 대상으로 한다고 이름을 알려 선택 범위를 명확히 합니다.',
      },
      {
        title: '체크 상태와 혼합 상태를 네이티브 컨트롤에 반영합니다',
        detail:
          'checked와 indeterminate 상태를 실제 체크박스에 연결하므로 보조 기술이 선택 여부와 일부 선택 상태를 읽을 수 있습니다. 선택 행의 배경색은 이 상태를 보완하는 시각적 표시이며 상태 전달을 색에만 맡기지 않습니다.',
      },
      {
        title: '페이지 이동과 선택 결과에 이름·변경 안내를 둡니다',
        detail:
          '페이지네이션에는 요청 목록 페이지 이동이라는 내비게이션 이름을 지정하고, 선택 개수에는 aria-live="polite"를 사용해 변경 내용을 방해가 덜한 방식으로 알립니다.',
      },
      {
        title: '사용할 수 없는 작업은 비활성화합니다',
        detail:
          '선택 항목이 없으면 하단 작업 버튼에 disabled를 적용합니다. 시각적으로만 비활성화하지 않고 실제 조작도 막아, 작업 대상이 없는 상태에서 실행되는 것을 방지합니다.',
      },
    ],
    keyPoints: [
      {
        label: '페이지네이션과 선택은 별개의 상태입니다.',
        detail: '페이지는 표시 범위를, selectedIds는 사용자가 선택한 대상을 나타냅니다.',
      },
      {
        label: '“전체 선택”의 범위를 명확히 합니다.',
        detail: '이 화면에서는 전체 데이터가 아니라 현재 페이지의 행만 선택합니다.',
      },
      {
        label: '조건 변경 후 상태를 정리합니다.',
        detail: '검색 결과와 기존 페이지·선택이 불일치하지 않게 초기화합니다.',
      },
    ],
    presentation:
      '“페이지별로 보여줄 행을 계산하고, 선택 상태는 페이지 번호가 아니라 행 ID로 관리했습니다. 체크박스 이름과 혼합 상태를 제공해 선택을 보조 기술에도 전달하고, 헤더 선택 범위를 현재 페이지로 제한했습니다.”',
  },
  4: {
    title: '상세 다이얼로그까지 완성하는 과정',
    intro:
      '마지막 단계에서는 목록의 핵심 상호작용을 한 화면에 연결하고, 상세 내용을 별도 컴포넌트로 분리합니다. 마우스 클릭뿐 아니라 키보드 조작, 다이얼로그 종료 후 포커스 위치까지 완성해야 실제 사용 가능한 UI가 됩니다.',
    steps: [
      {
        title: '페이지가 선택 데이터와 다이얼로그 열림 상태를 소유합니다',
        description:
          'selectedRecord에는 현재 열 상세 요청을, isDetailDialogOpen에는 팝업의 열림 여부를 저장합니다. 목록에서 행을 열 때 부모가 두 값을 갱신하고, 다이얼로그 컴포넌트에는 선택된 record와 v-model 상태를 전달합니다. 이 방식은 표시 컴포넌트가 목록의 필터·페이지 상태까지 알 필요가 없게 합니다.',
        code: `<ListWorkflowDetailDialog
  v-model="isDetailDialogOpen"
  :record="selectedRecord"
/>`,
      },
      {
        title: '다이얼로그는 props, v-model, 슬롯으로 책임을 나눕니다',
        description:
          'ListWorkflowDetailDialog의 record prop은 표시할 데이터를 받고, defineModel은 열림 상태를 부모와 동기화합니다. actions라는 named slot은 부모가 닫기 버튼 등 하단 작업 UI를 교체할 수 있게 합니다. 따라서 상세 레이아웃과 열기·닫기 버튼 구성을 느슨하게 결합하면서 재사용할 수 있습니다.',
      },
      {
        title: '마우스와 키보드가 모두 사용할 수 있는 진입점을 둡니다',
        description:
          '행 클릭은 빠른 마우스 조작을 제공하고, 제목 셀에는 실제 button 요소를 둬 Tab과 Enter/Space 키로 상세를 열 수 있게 합니다. 상세 버튼 클릭은 이벤트 전파를 막아 행 클릭 로직이 중복 실행되지 않게 하며, 체크박스에도 전파 차단을 적용해 선택 조작이 팝업 열기로 이어지지 않게 합니다.',
      },
      {
        title: '닫힌 뒤에는 열었던 제목 버튼으로 포커스를 복귀합니다',
        description:
          'openDetails는 행 안의 .detail-link 요소를 저장합니다. 다이얼로그의 after-leave가 발생한 뒤 nextTick으로 DOM 갱신을 기다리고, 저장한 요소가 아직 문서에 연결되어 있는지 확인한 다음 focus()를 호출합니다. 사용자는 닫힌 뒤 키보드 탐색을 처음 위치부터 다시 시작하지 않아도 됩니다.',
      },
      {
        title: '완성 단계에만 필요한 요약 정보와 피드백을 추가합니다',
        description:
          'ListWorkflowSearchBar의 summary 슬롯에 담당자 필터 상태를 넣어 검색 결과뿐 아니라 현재 조건도 한눈에 확인하게 합니다. 대량 작업 예제는 선택 건수를 snackbar로 안내하고, 결과 없음 상태·접근 가능한 다이얼로그 제목·상태 칩 등을 포함해 화면의 정보와 피드백을 마무리합니다.',
      },
    ],
    accessibility: [
      {
        title: '상세 열기 버튼에 키보드 조작과 명확한 이름을 제공합니다',
        detail:
          '제목 셀의 실제 button은 Tab으로 도달하고 Enter 또는 Space로 실행할 수 있습니다. aria-label에 전체 제목과 상세 보기 목적을 함께 넣어 말줄임 표시와 관계없이 어떤 동작인지 알 수 있게 하고, focus-visible 윤곽선으로 키보드 포커스 위치를 보여줍니다.',
      },
      {
        title: '다이얼로그 제목을 프로그램으로 연결합니다',
        detail:
          'v-dialog의 aria-labelledby가 내부 h2를 가리켜 팝업이 열릴 때 어떤 요청의 상세인지 확인할 수 있습니다. 닫기 버튼에도 텍스트 이름이 있어 목적을 아이콘이나 모양만으로 추측할 필요가 없습니다.',
      },
      {
        title: '팝업을 닫은 뒤 원래 작업 위치로 돌아옵니다',
        detail:
          'after-leave 이후 저장해 둔 상세 버튼에 포커스를 복귀합니다. 키보드 사용자가 팝업을 닫고 페이지 처음부터 다시 탐색하지 않도록 이전 맥락을 보존합니다.',
      },
      {
        title: '상태와 설명을 텍스트 및 대비로 함께 표현합니다',
        detail:
          '요청 상태는 칩 안의 텍스트로 표시해 색상만으로 의미를 전달하지 않습니다. 상세 설명과 메타데이터 레이블은 표면색과 읽기 쉬운 전경색 조합을 사용해 배경색에 묻히지 않도록 합니다.',
      },
    ],
    keyPoints: [
      {
        label: '상태 소유권을 명확히 합니다.',
        detail: '화면 전체 상태는 부모 페이지, 상세 표시 책임은 다이얼로그 컴포넌트가 맡습니다.',
      },
      {
        label: '키보드 접근성과 포커스 복귀까지 구현합니다.',
        detail: '버튼 이름, 모달 제목, 닫힌 뒤 포커스 위치가 한 흐름으로 이어져야 합니다.',
      },
      {
        label: '컴포넌트 API를 활용해 결합도를 낮춥니다.',
        detail: 'props는 데이터 전달, v-model은 열림 상태 동기화, slot은 하단 UI 확장에 씁니다.',
      },
    ],
    presentation:
      '“부모 화면이 선택된 요청과 다이얼로그 상태를 관리하고, 상세 컴포넌트는 props와 v-model로 필요한 정보만 받습니다. 키보드로 열 수 있는 이름 있는 버튼과 다이얼로그 제목을 제공하고, 닫힌 뒤 원래 버튼으로 포커스를 돌려 사용자의 위치를 보존합니다.”',
  },
}

const guide = guides[props.step]
</script>

<template>
  <section v-if="guide" class="learning-guide" :aria-labelledby="`learning-guide-title-${step}`">
    <header class="learning-guide__header">
      <p class="learning-guide__eyebrow">BUILD NOTES · STEP {{ String(step).padStart(2, '0') }}</p>
      <h2 :id="`learning-guide-title-${step}`">{{ guide.title }}</h2>
      <p>{{ guide.intro }}</p>
    </header>

    <ol class="learning-steps">
      <li v-for="(item, index) in guide.steps" :key="item.title" class="learning-step">
        <span class="learning-step__number" aria-hidden="true">{{ index + 1 }}</span>
        <div class="learning-step__content">
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <figure v-if="item.code" class="learning-code">
            <figcaption>코드 예시</figcaption>
            <pre><code>{{ item.code }}</code></pre>
          </figure>
        </div>
      </li>
    </ol>

    <aside class="learning-key-points" :aria-labelledby="`learning-key-points-${step}`">
      <h3 :id="`learning-key-points-${step}`">꼭 기억할 핵심 포인트</h3>
      <ul>
        <li v-for="point in guide.keyPoints" :key="point.label">
          <strong>{{ point.label }}</strong>
          {{ point.detail }}
        </li>
      </ul>
    </aside>

    <section class="learning-accessibility" :aria-labelledby="`learning-accessibility-${step}`">
      <h3 :id="`learning-accessibility-${step}`">접근성을 위해 이렇게 작업했습니다</h3>
      <ul>
        <li v-for="item in guide.accessibility" :key="item.title">
          <strong>{{ item.title }}</strong>
          <p>{{ item.detail }}</p>
        </li>
      </ul>
    </section>

    <p class="learning-presentation">
      <strong>요약설명</strong>
      {{ guide.presentation }}
    </p>
  </section>
</template>

<style scoped>
.learning-guide {
  padding: 28px;
  margin-top: 32px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.16);
  border-radius: 20px;
  background: rgb(var(--v-theme-surface));
  color: rgb(var(--v-theme-on-surface));
}

.learning-guide__header {
  max-width: 860px;
}

.learning-guide__eyebrow {
  margin: 0 0 8px;
  color: rgb(var(--v-theme-primary));
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.learning-guide__header h2 {
  margin: 0;
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  line-height: 1.35;
}

.learning-guide__header > p:last-child {
  margin: 12px 0 0;
  line-height: 1.8;
}

.learning-steps {
  display: grid;
  gap: 12px;
  padding: 0;
  margin: 24px 0;
  list-style: none;
  counter-reset: learning-step;
}

.learning-step {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 14px;
  padding: 18px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.12);
  border-radius: 14px;
}

.learning-step__number {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 50%;
  background: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-on-primary));
  font-weight: 700;
}

.learning-step__content h3,
.learning-key-points h3 {
  margin: 2px 0 8px;
  font-size: 1.05rem;
  line-height: 1.5;
}

.learning-step__content p,
.learning-key-points li,
.learning-presentation {
  line-height: 1.8;
}

.learning-step__content p {
  margin: 0;
}

.learning-code {
  overflow-x: auto;
  margin: 14px 0 0;
  border: 1px solid rgba(var(--v-theme-on-surface-variant), 0.28);
  border-radius: 12px;
  background: rgb(var(--v-theme-surface-variant));
  color: rgb(var(--v-theme-on-surface-variant));
}

.learning-code figcaption {
  padding: 8px 14px;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface-variant), 0.24);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.learning-code pre {
  overflow-x: auto;
  padding: 16px;
  margin: 0;
  color: inherit;
  font-family: ui-monospace, 'Cascadia Code', 'SFMono-Regular', Consolas, monospace;
  font-size: 0.875rem;
  line-height: 1.75;
  tab-size: 2;
  white-space: pre;
}

.learning-code code {
  font: inherit;
}

.learning-key-points {
  padding: 18px 20px;
  border: 1px solid rgba(var(--v-theme-primary), 0.38);
  border-left-width: 4px;
  border-radius: 12px;
}

.learning-key-points h3 {
  margin-top: 0;
}

.learning-accessibility {
  margin-top: 20px;
}

.learning-accessibility h3 {
  margin: 0 0 12px;
  font-size: 1.05rem;
  line-height: 1.5;
}

.learning-accessibility ul {
  display: grid;
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.learning-accessibility li {
  padding: 14px 16px;
  border-left: 3px solid rgb(var(--v-theme-primary));
  background: rgba(var(--v-theme-on-surface), 0.045);
}

.learning-accessibility p {
  margin: 4px 0 0;
  line-height: 1.75;
}

.learning-key-points ul {
  display: grid;
  gap: 6px;
  padding-left: 22px;
  margin: 0;
}

.learning-presentation {
  padding: 16px 18px;
  margin: 16px 0 0;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.14);
  border-radius: 12px;
}

.learning-presentation strong {
  display: block;
  margin-bottom: 4px;
  color: rgb(var(--v-theme-primary));
}

@media (max-width: 600px) {
  .learning-guide {
    padding: 20px 16px;
  }

  .learning-step {
    grid-template-columns: 30px minmax(0, 1fr);
    gap: 10px;
    padding: 14px;
  }

  .learning-step__number {
    width: 28px;
    height: 28px;
  }
}
</style>
