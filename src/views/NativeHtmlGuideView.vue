<script setup>
defineOptions({ name: 'NativeHtmlGuideView' })
</script>

<template>
  <v-container class="native-guide py-8 py-md-12">
    <header class="native-guide__header">
      <p class="text-overline text-primary font-weight-bold">ACCESSIBILITY FOUNDATION</p>
      <h1 class="text-h3 font-weight-bold">네이티브 HTML 의미론</h1>
      <p class="text-body-1 text-medium-emphasis mt-4">
        네이티브 HTML 의미론은 태그가 콘텐츠의 역할과 구조를 브라우저 및 보조기술에 전달하는
        특성입니다. 올바른 요소를 선택하면 의미뿐 아니라 기본 키보드 조작, 포커스, 브라우저 기능도
        함께 제공됩니다.
      </p>
    </header>

    <aside aria-label="네이티브 HTML 우선 사용 원칙" class="guide-note mb-8">
      <v-icon color="info" icon="mdi-lightbulb-outline" />
      <p class="mb-0">
        <strong>우선순위:</strong> 목적에 맞는 네이티브 HTML 요소를 먼저 선택하고, 네이티브
        요소만으로 전달할 수 없는 이름·설명·상태·관계가 있을 때 ARIA를 보완적으로 사용합니다. 의미
        없는 <code>&lt;div&gt;</code>에 <code>role</code>을 붙이는 것만으로 버튼의 동작이나 키보드
        지원이 생기지는 않습니다.
      </p>
    </aside>

    <section aria-labelledby="landmarks-heading" class="guide-section">
      <h2 id="landmarks-heading" class="text-h5 font-weight-bold">1. 페이지 구조와 랜드마크</h2>
      <p class="text-body-1 text-medium-emphasis">
        랜드마크는 페이지의 큰 영역을 구분해 보조기술 사용자가 원하는 영역으로 빠르게 이동하도록
        돕습니다. 화면마다 주요 콘텐츠를 감싸는 <code>&lt;main&gt;</code>은 하나만 두는 것이
        일반적입니다.
      </p>
      <v-card rounded="xl">
        <v-card-text>
          <pre class="code-example"><code>&lt;header&gt;
  &lt;a href="/"&gt;사이트 이름&lt;/a&gt;
&lt;/header&gt;
&lt;nav aria-label="주요 메뉴"&gt;...&lt;/nav&gt;
&lt;main&gt;
  &lt;h1&gt;페이지 제목&lt;/h1&gt;
  &lt;section aria-labelledby="news-title"&gt;
    &lt;h2 id="news-title"&gt;새 소식&lt;/h2&gt;
    ...
  &lt;/section&gt;
&lt;/main&gt;
&lt;footer&gt;...&lt;/footer&gt;</code></pre>
          <ul class="semantic-list">
            <li><code>&lt;header&gt;</code>: 사이트나 섹션의 도입부, 제목, 로고 등</li>
            <li>
              <code>&lt;nav&gt;</code>: 주요 탐색 링크 묶음. 페이지에 여러 개면 각각 이름을 구분
            </li>
            <li><code>&lt;main&gt;</code>: 해당 페이지의 중심 콘텐츠</li>
            <li><code>&lt;aside&gt;</code>: 본문과 간접적으로 관련된 보조 콘텐츠</li>
            <li><code>&lt;footer&gt;</code>: 사이트나 섹션의 맺음말, 관련 링크 등</li>
          </ul>
        </v-card-text>
      </v-card>
    </section>

    <section aria-labelledby="headings-heading" class="guide-section">
      <h2 id="headings-heading" class="text-h5 font-weight-bold">2. 제목과 콘텐츠 구조</h2>
      <p class="text-body-1 text-medium-emphasis">
        제목 요소는 글자 크기 장식이 아니라 문서의 계층을 표현합니다. 일반적으로 페이지에는
        <code>&lt;h1&gt;</code>을 두고, 하위 내용은 논리적인 순서로 <code>&lt;h2&gt;</code>,
        <code>&lt;h3&gt;</code>를 사용합니다. 시각적 크기는 CSS 클래스로 조절하세요.
      </p>
      <v-card rounded="xl">
        <v-card-text>
          <pre class="code-example"><code>&lt;h1&gt;계정 설정&lt;/h1&gt;
  &lt;h2&gt;개인 정보&lt;/h2&gt;
    &lt;h3&gt;연락처&lt;/h3&gt;
  &lt;h2&gt;알림 설정&lt;/h2&gt;</code></pre>
          <p class="text-body-2 text-medium-emphasis mt-4">
            제목 단계를 글자 크기만을 위해 건너뛰지 마세요. 섹션의 제목이 필요 없는 시각적 문구라면
            제목 태그 대신 일반 텍스트를 사용합니다.
          </p>
        </v-card-text>
      </v-card>
    </section>

    <section aria-labelledby="actions-heading" class="guide-section">
      <h2 id="actions-heading" class="text-h5 font-weight-bold">3. 링크와 버튼은 역할에 맞게</h2>
      <v-row>
        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title>다른 위치로 이동: <code>&lt;a&gt;</code></template>
              <template #subtitle>URL이나 페이지 내 위치로 이동할 때 사용합니다.</template>
            </v-card-item>
            <v-card-text>
              <a class="example-link" href="#forms-heading">입력 폼 예제로 이동</a>
              <pre class="code-example"><code>&lt;a href="/board"&gt;게시판으로 이동&lt;/a&gt;
&lt;a href="#contact"&gt;문의 폼으로 이동&lt;/a&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                링크는 브라우저의 주소 복사, 새 탭 열기, 뒤로 가기 같은 기본 기능을 제공합니다.
              </p>
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title>동작 실행: <code>&lt;button&gt;</code></template>
              <template #subtitle>현재 화면에서 작업을 수행할 때 사용합니다.</template>
            </v-card-item>
            <v-card-text>
              <details class="sample-details">
                <summary>네이티브 펼침 영역 보기</summary>
                <p class="sample-panel">
                  details와 summary는 브라우저가 기본 펼침 상태와 키보드 조작을 제공합니다.
                </p>
              </details>
              <pre class="code-example"><code>&lt;button type="button" @click="openDialog"&gt;
  상세 정보 열기
&lt;/button&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                <code>&lt;div @click&gt;</code>로 버튼을 흉내 내기보다 실제 버튼을 사용하세요. 폼 안
                버튼은 의도가 제출이 아니라면 <code>type="button"</code>을 지정합니다.
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <section aria-labelledby="forms-heading" class="guide-section">
      <h2 id="forms-heading" class="text-h5 font-weight-bold">4. 폼과 입력 요소</h2>
      <p class="text-body-1 text-medium-emphasis">
        입력 컨트롤에는 연결된 레이블을 제공하고, 목적에 맞는 입력 타입과 자동완성 정보를
        지정합니다. 관련된 입력은 <code>&lt;fieldset&gt;</code>과 <code>&lt;legend&gt;</code>로
        묶습니다.
      </p>
      <v-card rounded="xl">
        <v-card-text>
          <pre class="code-example"><code>&lt;form&gt;
  &lt;label for="email"&gt;이메일&lt;/label&gt;
  &lt;input id="email" name="email" type="email"
         autocomplete="email" required&gt;

  &lt;fieldset&gt;
    &lt;legend&gt;연락 방법&lt;/legend&gt;
    &lt;label&gt;&lt;input type="radio" name="contact" value="email"&gt; 이메일&lt;/label&gt;
    &lt;label&gt;&lt;input type="radio" name="contact" value="phone"&gt; 전화&lt;/label&gt;
  &lt;/fieldset&gt;

  &lt;button type="submit"&gt;저장&lt;/button&gt;
  &lt;button type="reset"&gt;초기화&lt;/button&gt;
&lt;/form&gt;</code></pre>
          <ul class="semantic-list">
            <li><code>label</code>의 <code>for</code>와 입력의 <code>id</code>를 연결합니다.</li>
            <li>
              <code>type="email"</code>, <code>type="date"</code>처럼 입력 목적에 맞는 타입을
              사용합니다.
            </li>
            <li>
              필수 필드는 <code>required</code>를 사용하고, 오류에는 구체적인 해결 안내를
              제공합니다.
            </li>
            <li>같은 이름의 라디오 그룹은 하나의 선택 그룹으로 동작합니다.</li>
          </ul>
        </v-card-text>
      </v-card>
    </section>

    <section aria-labelledby="lists-heading" class="guide-section">
      <h2 id="lists-heading" class="text-h5 font-weight-bold">5. 목록과 데이터 표</h2>
      <v-row>
        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title>항목 모음에는 목록</template>
              <template #subtitle>항목의 순서와 관계가 의미에 맞게 전달됩니다.</template>
            </v-card-item>
            <v-card-text>
              <pre class="code-example"><code>&lt;ul&gt;
  &lt;li&gt;검색&lt;/li&gt;
  &lt;li&gt;필터&lt;/li&gt;
&lt;/ul&gt;

&lt;ol&gt;
  &lt;li&gt;정보 입력&lt;/li&gt;
  &lt;li&gt;내용 확인&lt;/li&gt;
  &lt;li&gt;제출&lt;/li&gt;
&lt;/ol&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                순서가 중요하지 않은 모음은 <code>ul</code>, 절차나 순서가 중요한 경우에는
                <code>ol</code>을 사용합니다.
              </p>
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title>행과 열의 관계에는 표</template>
              <template #subtitle>단순 배치에는 표 대신 레이아웃을 사용합니다.</template>
            </v-card-item>
            <v-card-text>
              <pre class="code-example"><code>&lt;table&gt;
  &lt;caption&gt;팀 멤버 목록&lt;/caption&gt;
  &lt;thead&gt;
    &lt;tr&gt;&lt;th scope="col"&gt;이름&lt;/th&gt;&lt;th scope="col"&gt;팀&lt;/th&gt;&lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt;&lt;th scope="row"&gt;김민지&lt;/th&gt;&lt;td&gt;제품팀&lt;/td&gt;&lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                캡션은 표의 목적을 설명하고, <code>scope</code>는 셀과 헤더의 관계를 분명하게
                합니다.
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <section aria-labelledby="content-heading" class="guide-section">
      <h2 id="content-heading" class="text-h5 font-weight-bold">6. 콘텐츠에 맞는 의미 요소</h2>
      <v-card rounded="xl">
        <v-card-text>
          <pre class="code-example"><code>&lt;article&gt;
  &lt;h2&gt;Vue 3 학습 노트&lt;/h2&gt;
  &lt;p&gt;작성일: &lt;time datetime="2026-11-25"&gt;2026년 11월 25일&lt;/time&gt;&lt;/p&gt;
  &lt;figure&gt;
    &lt;img src="diagram.png" alt="컴포넌트 간 데이터 흐름도"&gt;
    &lt;figcaption&gt;부모에서 자식으로 전달되는 props&lt;/figcaption&gt;
  &lt;/figure&gt;
&lt;/article&gt;

&lt;details&gt;
  &lt;summary&gt;자세한 설명 보기&lt;/summary&gt;
  &lt;p&gt;열리고 닫히는 기본 동작을 브라우저가 제공합니다.&lt;/p&gt;
&lt;/details&gt;</code></pre>
          <ul class="semantic-list">
            <li><code>article</code>: 독립적으로 배포하거나 재사용할 수 있는 콘텐츠</li>
            <li><code>figure</code>/<code>figcaption</code>: 본문에서 참조하는 그림과 설명</li>
            <li><code>time datetime</code>: 사람이 읽는 날짜와 기계가 해석할 날짜를 함께 제공</li>
            <li>
              <code>details</code>/<code>summary</code>: 기본 키보드 동작을 갖는 간단한 펼침 영역
            </li>
          </ul>
        </v-card-text>
      </v-card>
    </section>

    <section aria-labelledby="checklist-heading" class="guide-section">
      <h2 id="checklist-heading" class="text-h5 font-weight-bold">7. 마크업 점검 체크리스트</h2>
      <v-list lines="two" rounded="xl">
        <v-list-item
          prepend-icon="mdi-check-circle-outline"
          title="요소가 실제 목적에 맞는가?"
          subtitle="이동은 링크, 동작은 버튼, 행·열 데이터는 표를 사용합니다."
        />
        <v-list-item
          prepend-icon="mdi-check-circle-outline"
          title="제목과 랜드마크의 계층이 논리적인가?"
          subtitle="페이지 제목, 섹션 제목, main과 nav 영역을 확인합니다."
        />
        <v-list-item
          prepend-icon="mdi-check-circle-outline"
          title="키보드만으로 모든 컨트롤을 사용할 수 있는가?"
          subtitle="Tab 순서와 Enter/Space 동작을 실제로 확인합니다."
        />
        <v-list-item
          prepend-icon="mdi-check-circle-outline"
          title="네이티브 의미만으로 부족한 부분에만 ARIA를 추가했는가?"
          subtitle="ARIA가 네이티브 태그의 역할·상태·키보드 동작을 대체하지 않는지 확인합니다."
        />
      </v-list>
    </section>
  </v-container>
</template>

<style scoped>
.native-guide {
  max-width: 1080px;
}

.native-guide__header {
  max-width: 820px;
  margin-bottom: 28px;
}

.native-guide__header h1 {
  letter-spacing: -0.035em;
}

.guide-section {
  margin-top: 40px;
}

.guide-section > h2 {
  margin-bottom: 12px;
}

.guide-section > p {
  margin-bottom: 16px;
  line-height: 1.8;
}

.guide-note {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 18px;
  border: 1px solid rgb(var(--v-theme-info), 0.24);
  border-radius: 14px;
  background: rgb(var(--v-theme-info), 0.08);
  line-height: 1.8;
}

.guide-note .v-icon {
  flex: 0 0 auto;
  margin-top: 2px;
}

.code-example {
  overflow-x: auto;
  padding: 16px;
  border-radius: 12px;
  background: rgb(var(--v-theme-on-surface), 0.06);
  color: rgb(var(--v-theme-on-surface));
  font-size: 0.82rem;
  line-height: 1.65;
  white-space: pre;
}

.code-example code {
  font-family: Consolas, 'Courier New', monospace;
}

.semantic-list {
  padding-left: 1.3rem;
  margin-top: 16px;
  line-height: 1.9;
}

.example-link {
  color: rgb(var(--v-theme-primary));
  text-decoration: underline;
  text-underline-offset: 3px;
}

.example-link:focus-visible {
  outline: 3px solid rgb(var(--v-theme-primary), 0.45);
  outline-offset: 3px;
}

.sample-panel {
  padding: 12px;
  margin: 12px 0 0;
  border-radius: 8px;
  background: rgb(var(--v-theme-primary), 0.08);
}

.sample-details summary {
  width: fit-content;
  color: rgb(var(--v-theme-primary));
  cursor: pointer;
  font-weight: 600;
}

.sample-details summary:focus-visible {
  outline: 3px solid rgb(var(--v-theme-primary), 0.45);
  outline-offset: 3px;
}
</style>
