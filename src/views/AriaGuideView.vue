<script setup>
import { ref } from 'vue'

defineOptions({ name: 'AriaGuideView' })

const isDetailsOpen = ref(false)
const isFavorite = ref(false)
const announcementCount = ref(0)
</script>

<template>
  <v-container class="aria-guide py-8 py-md-12">
    <header class="aria-guide__header">
      <p class="text-overline text-primary font-weight-bold">ACCESSIBILITY GUIDE</p>
      <h1 class="text-h3 font-weight-bold">ARIA 속성과 사용 예제</h1>
      <p class="text-body-1 text-medium-emphasis mt-4">
        ARIA(Accessible Rich Internet Applications)는 브라우저의 접근성 트리에 역할, 이름, 상태와
        속성, 요소 사이의 관계를 보완해 스크린리더 등 보조기술에 전달하는 표준입니다. 가능한 경우
        네이티브 HTML 의미를 먼저 사용하세요.
      </p>
    </header>

    <aside aria-label="ARIA 사용 원칙" class="guide-note mb-8">
      <v-icon color="info" icon="mdi-information-outline" />
      <p class="mb-0">
        ARIA는 보조기술에 의미를 전달하지만, 버튼 동작이나 키보드 조작을 자동으로 만들어 주지는
        않습니다. 의미에 맞는 HTML 요소를 사용하고 필요한 속성만 추가하세요. 잘못된 ARIA는 올바른
        ARIA가 없는 것보다 더 혼란스러운 안내를 만들 수 있습니다.
      </p>
    </aside>

    <section aria-labelledby="aria-model-heading" class="mb-8">
      <h2 id="aria-model-heading" class="text-h5 font-weight-bold mb-4">
        ARIA는 어떤 정보를 전달하나요?
      </h2>
      <v-row>
        <v-col cols="12" sm="6" lg="3">
          <v-card class="h-100" rounded="xl" variant="tonal">
            <v-card-item>
              <template #title>역할 (Role)</template>
              <template #subtitle>요소가 무엇인지</template>
            </v-card-item>
            <v-card-text>
              <code>button</code>, <code>navigation</code>, <code>dialog</code>처럼 요소의 종류를
              전달합니다. 네이티브 <code>&lt;button&gt;</code>은 이미 버튼 역할을 갖습니다.
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" sm="6" lg="3">
          <v-card class="h-100" rounded="xl" variant="tonal">
            <v-card-item>
              <template #title>이름 (Name)</template>
              <template #subtitle>요소가 무엇이라고 불리는지</template>
            </v-card-item>
            <v-card-text>
              버튼의 보이는 텍스트, 연결된 <code>&lt;label&gt;</code>,
              <code>aria-label</code> 등으로 제공합니다.
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" sm="6" lg="3">
          <v-card class="h-100" rounded="xl" variant="tonal">
            <v-card-item>
              <template #title>상태와 속성</template>
              <template #subtitle>현재 상태와 추가 정보</template>
            </v-card-item>
            <v-card-text>
              펼침 상태, 선택 상태, 필수 여부, 유효성 등은 <code>aria-expanded</code>,
              <code>aria-pressed</code>, <code>aria-required</code> 등으로 전달합니다.
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" sm="6" lg="3">
          <v-card class="h-100" rounded="xl" variant="tonal">
            <v-card-item>
              <template #title>관계</template>
              <template #subtitle>서로 연결된 요소</template>
            </v-card-item>
            <v-card-text>
              설명, 제목, 제어 대상을 <code>aria-describedby</code>, <code>aria-labelledby</code>,
              <code>aria-controls</code>로 연결합니다.
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <section aria-labelledby="aria-name-heading" class="mb-8">
      <h2 id="aria-name-heading" class="text-h5 font-weight-bold mb-4">1. 이름과 설명</h2>
      <v-row>
        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title><code>aria-label</code></template>
              <template #subtitle
                >화면에 보이는 텍스트가 없는 요소에 접근 가능한 이름을 줍니다.</template
              >
            </v-card-item>
            <v-card-text>
              <v-btn
                aria-label="즐겨찾기 추가"
                color="primary"
                icon="mdi-star-outline"
                variant="tonal"
              />
              <pre class="code-example"><code>&lt;button aria-label="즐겨찾기 추가"&gt;
  &lt;svg aria-hidden="true"&gt;...&lt;/svg&gt;
&lt;/button&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                아이콘 버튼처럼 보이는 이름이 없을 때 사용합니다. 텍스트가 이미 있는 버튼에는 보통
                추가할 필요가 없습니다. 보이는 버튼 문구와 다른 이름을 주면 화면 사용자와 스크린리더
                사용자가 서로 다른 버튼을 이해할 수 있으므로 보이는 문구를 이름에 포함하세요.
              </p>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title><code>aria-labelledby</code></template>
              <template #subtitle>화면에 존재하는 요소의 텍스트를 이름으로 연결합니다.</template>
            </v-card-item>
            <v-card-text>
              <section aria-labelledby="sample-region-title" class="sample-region">
                <h3 id="sample-region-title" class="text-subtitle-1 font-weight-bold">영화 추천</h3>
                <p>이번 주 추천 작품을 확인해 보세요.</p>
              </section>
              <pre class="code-example"><code>&lt;section aria-labelledby="recommend-title"&gt;
  &lt;h2 id="recommend-title"&gt;영화 추천&lt;/h2&gt;
&lt;/section&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                연결 대상의 <code>id</code>는 페이지에서 고유하고 실제로 존재해야 합니다. 여러 ID를
                공백으로 나열해 이름을 구성할 수도 있습니다.
              </p>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title><code>aria-describedby</code></template>
              <template #subtitle>요소의 이름과 별도로 추가 설명이나 안내를 연결합니다.</template>
            </v-card-item>
            <v-card-text>
              <label class="d-block text-body-2 mb-1" for="sample-email">이메일</label>
              <input
                id="sample-email"
                aria-describedby="sample-email-hint"
                autocomplete="email"
                class="sample-input"
                placeholder="name@example.com"
                type="email"
              />
              <p id="sample-email-hint" class="text-caption text-medium-emphasis mt-2">
                계정 확인에 사용할 이메일 주소를 입력하세요.
              </p>
              <pre class="code-example"><code>&lt;label for="email"&gt;이메일&lt;/label&gt;
&lt;input id="email" aria-describedby="email-hint"&gt;
&lt;p id="email-hint"&gt;계정 확인에 사용합니다.&lt;/p&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                입력 이름은 실제 <code>&lt;label&gt;</code>로 제공하고, 추가 안내만 연결합니다.
                <code>aria-describedby</code>에는 오류 메시지 ID를 함께 연결할 수도 있습니다.
              </p>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title><code>alt</code> 텍스트</template>
              <template #subtitle>이미지의 목적에 따라 대체 텍스트를 제공합니다.</template>
            </v-card-item>
            <v-card-text>
              <p class="text-body-2">
                정보가 담긴 포스터에는 <code>alt="영화 제목 포스터"</code>처럼 내용을 설명합니다.
                순수 장식 이미지라면 <code>alt=""</code>로 중복 낭독을 방지합니다.
              </p>
              <pre
                class="code-example"
              ><code>&lt;img src="poster.jpg" alt="바다를 배경으로 선 두 주인공"&gt;
&lt;img src="decoration.svg" alt=""&gt;</code></pre>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <section aria-labelledby="aria-state-heading" class="mb-8">
      <h2 id="aria-state-heading" class="text-h5 font-weight-bold mb-4">2. 상태와 관계</h2>
      <v-row>
        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title><code>aria-expanded</code>와 <code>aria-controls</code></template>
              <template #subtitle> 펼침/접힘 상태와 제어하는 영역을 연결합니다. </template>
            </v-card-item>
            <v-card-text>
              <v-btn
                :aria-expanded="isDetailsOpen"
                aria-controls="aria-details-panel"
                append-icon="mdi-chevron-down"
                color="primary"
                variant="tonal"
                @click="isDetailsOpen = !isDetailsOpen"
              >
                {{ isDetailsOpen ? '설명 접기' : '설명 펼치기' }}
              </v-btn>
              <div v-show="isDetailsOpen" id="aria-details-panel" class="sample-region mt-3">
                펼침 버튼의 상태가 바뀌고, 연결된 설명 영역이 표시됩니다.
              </div>
              <pre class="code-example"><code>&lt;button aria-expanded="false"
        aria-controls="details"&gt;설명 펼치기&lt;/button&gt;
&lt;div id="details" hidden&gt;상세 설명&lt;/div&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                Vue에서는 <code>aria-expanded</code>를 실제 상태에 바인딩하고, 제어 영역의
                <code>id</code>와 일치시킵니다.
              </p>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <v-card class="h-100" rounded="xl">
            <v-card-item>
              <template #title><code>aria-pressed</code></template>
              <template #subtitle>토글 버튼이 눌린 상태인지 전달합니다.</template>
            </v-card-item>
            <v-card-text>
              <v-btn
                :aria-pressed="isFavorite"
                :color="isFavorite ? 'amber-darken-2' : 'default'"
                :prepend-icon="isFavorite ? 'mdi-star' : 'mdi-star-outline'"
                variant="tonal"
                @click="isFavorite = !isFavorite"
              >
                즐겨찾기
              </v-btn>
              <pre
                class="code-example"
              ><code>&lt;button aria-pressed="true"&gt;즐겨찾기&lt;/button&gt;</code></pre>
              <p class="text-body-2 text-medium-emphasis mt-3">
                토글이 아닌 일회성 동작 버튼에는 사용하지 않습니다.
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <section aria-labelledby="aria-state-details-heading" class="mb-8">
      <h2 id="aria-state-details-heading" class="text-h5 font-weight-bold mb-4">
        3. 상태, 숨김, 현재 위치
      </h2>
      <v-table class="aria-table" density="comfortable">
        <caption class="table-caption">
          상태 및 관계 ARIA 속성의 자세한 사용법
        </caption>
        <thead>
          <tr>
            <th scope="col">속성</th>
            <th scope="col">무엇을 알리는가</th>
            <th scope="col">실무 주의점</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><code>aria-expanded</code></th>
            <td>제어 영역이 펼쳐져 있는지</td>
            <td>실제 UI 상태와 항상 동기화하고, 접힘/펼침 컨트롤에 사용합니다.</td>
          </tr>
          <tr>
            <th scope="row"><code>aria-controls</code></th>
            <td>이 컨트롤이 제어하는 요소</td>
            <td>대상 요소의 고유한 <code>id</code>를 가리킵니다.</td>
          </tr>
          <tr>
            <th scope="row"><code>aria-pressed</code></th>
            <td>토글 버튼의 눌림 상태</td>
            <td>토글 동작에만 사용하고, 버튼의 이름은 상태 변경으로 바꾸지 않는 편이 좋습니다.</td>
          </tr>
          <tr>
            <th scope="row"><code>aria-current</code></th>
            <td>탐색/절차에서 현재 항목</td>
            <td>
              현재 페이지에는 <code>page</code>, 단계에는 <code>step</code> 등 적절한 값을 씁니다.
            </td>
          </tr>
          <tr>
            <th scope="row"><code>aria-invalid</code></th>
            <td>사용자 입력이 유효하지 않음</td>
            <td>오류일 때만 설정하고, 무엇을 어떻게 고칠지 오류 텍스트로 설명합니다.</td>
          </tr>
          <tr>
            <th scope="row"><code>aria-disabled</code></th>
            <td>현재 사용할 수 없는 상태</td>
            <td>
              동작이나 포커스를 막지 않습니다. 가능하면 네이티브 <code>disabled</code>를 쓰세요.
            </td>
          </tr>
          <tr>
            <th scope="row"><code>aria-hidden="true"</code></th>
            <td>접근성 트리에서 요소를 제외</td>
            <td>
              화면에서는 계속 보일 수 있고 키보드 포커스도 막지 않으므로 포커스 요소에 쓰지
              않습니다.
            </td>
          </tr>
        </tbody>
      </v-table>
      <pre class="code-example"><code>&lt;button aria-expanded="true" aria-controls="filters"&gt;
  필터 접기
&lt;/button&gt;
&lt;div id="filters"&gt;...필터 컨트롤...&lt;/div&gt;

&lt;a href="/examples/aria" aria-current="page"&gt;ARIA 접근성&lt;/a&gt;
&lt;input aria-invalid="true" aria-describedby="email-error"&gt;
&lt;p id="email-error"&gt;올바른 이메일 주소를 입력하세요.&lt;/p&gt;</code></pre>
    </section>

    <section aria-labelledby="aria-announcement-heading" class="mb-8">
      <h2 id="aria-announcement-heading" class="text-h5 font-weight-bold mb-4">
        4. 동적 안내와 상태 메시지
      </h2>
      <v-card rounded="xl">
        <v-card-text>
          <p class="text-body-1 mb-4">
            <code>aria-live</code>, <code>role="status"</code>, <code>role="alert"</code>는 화면
            이동 없이 바뀌는 내용을 보조기술에 알립니다.
          </p>
          <v-btn color="primary" @click="announcementCount++">완료 수 늘리기</v-btn>
          <p aria-live="polite" class="mt-4" role="status">완료한 작업: {{ announcementCount }}</p>
          <pre class="code-example"><code>&lt;p role="status" aria-live="polite"&gt;
  완료한 작업: &#123;&#123; count &#125;&#125;
&lt;/p&gt;</code></pre>
          <aside class="guide-note guide-note--warning mt-4">
            <v-icon color="warning" icon="mdi-alert-outline" />
            <p class="mb-0">
              <code>role="status"</code>는 일반적으로 <code>aria-live="polite"</code>의 의미를
              포함해 현재 음성 안내가 끝난 뒤 알립니다. <code>role="alert"</code>는 보통
              <code>aria-live="assertive"</code>처럼 즉시 알려야 하는 긴급 오류에 한정합니다. 모든
              상태 메시지를 실시간 영역으로 만들면 과도한 낭독을 일으킬 수 있습니다.
            </p>
          </aside>
          <p class="text-body-2 text-medium-emphasis mt-4">
            동적 메시지를 안정적으로 알리려면 실시간 영역을 처음부터 DOM에 두고 그 안의 텍스트를
            변경하세요. 메시지가 나타날 때 영역 자체를 처음 생성하면 일부 보조기술에서 변경을 놓칠
            수 있습니다.
          </p>
        </v-card-text>
      </v-card>
    </section>

    <section aria-labelledby="aria-other-heading" class="mb-8">
      <h2 id="aria-other-heading" class="text-h5 font-weight-bold mb-4">5. 기타 자주 쓰는 속성</h2>
      <v-table class="aria-table" density="comfortable">
        <caption class="table-caption">
          자주 사용하는 ARIA 속성과 목적
        </caption>
        <thead>
          <tr>
            <th scope="col">속성</th>
            <th scope="col">목적</th>
            <th scope="col">주의점</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><code>aria-hidden="true"</code></th>
            <td>보조기술에서 장식 요소를 숨깁니다.</td>
            <td>포커스 가능한 요소나 그 부모에는 적용하지 않습니다.</td>
          </tr>
          <tr>
            <th scope="row"><code>aria-current="page"</code></th>
            <td>현재 페이지나 단계임을 표시합니다.</td>
            <td>탐색 메뉴의 현재 위치 등에 사용합니다.</td>
          </tr>
          <tr>
            <th scope="row"><code>aria-invalid="true"</code></th>
            <td>입력값이 유효하지 않음을 전달합니다.</td>
            <td>오류 설명을 <code>aria-describedby</code>로 함께 연결합니다.</td>
          </tr>
          <tr>
            <th scope="row"><code>aria-required="true"</code></th>
            <td>필수 입력임을 전달합니다.</td>
            <td>폼에서는 가능한 경우 네이티브 <code>required</code>를 우선합니다.</td>
          </tr>
          <tr>
            <th scope="row"><code>aria-haspopup="dialog"</code></th>
            <td>버튼이 대화상자 같은 팝업을 여는 것을 알립니다.</td>
            <td>실제 팝업 동작과 올바른 포커스 관리도 구현해야 합니다.</td>
          </tr>
        </tbody>
      </v-table>

      <aside aria-label="ARIA 적용 원칙" class="guide-note guide-note--secondary mt-6">
        <v-icon color="secondary" icon="mdi-check-circle-outline" />
        <p class="mb-0">
          <strong>기억할 원칙:</strong> 네이티브 HTML 의미를 먼저 사용하고, ARIA는 부족한 이름·
          설명·상태·관계를 보완하는 데 사용하세요. ARIA를 추가한 뒤에는 키보드 조작과 실제
          스크린리더 안내도 함께 확인해야 합니다.
        </p>
      </aside>
    </section>

    <section aria-labelledby="aria-check-heading">
      <h2 id="aria-check-heading" class="text-h5 font-weight-bold mb-4">ARIA 적용 전후 체크</h2>
      <v-list lines="two" rounded="xl">
        <v-list-item
          prepend-icon="mdi-check-circle-outline"
          title="먼저 네이티브 HTML로 표현할 수 있는지 확인"
          subtitle="버튼, 링크, 입력 레이블, 제목, 목록, 표는 네이티브 의미와 동작이 우선입니다."
        />
        <v-list-item
          prepend-icon="mdi-check-circle-outline"
          title="속성 값과 화면 상태를 같은 상태값에서 관리"
          subtitle="aria-expanded=true인데 패널이 닫혀 있는 식의 불일치를 만들지 않습니다."
        />
        <v-list-item
          prepend-icon="mdi-check-circle-outline"
          title="참조 ID가 존재하고 고유한지 확인"
          subtitle="aria-labelledby, aria-describedby, aria-controls가 가리키는 대상이 유효해야 합니다."
        />
        <v-list-item
          prepend-icon="mdi-check-circle-outline"
          title="키보드와 보조기술에서 실제 사용을 확인"
          subtitle="ARIA 속성을 추가해도 포커스 이동이나 키보드 동작은 별도로 구현해야 할 수 있습니다."
        />
      </v-list>
    </section>
  </v-container>
</template>

<style scoped>
.aria-guide {
  max-width: 1120px;
}

.aria-guide__header {
  max-width: 800px;
  margin-bottom: 28px;
}

.aria-guide__header h1 {
  letter-spacing: -0.035em;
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

.guide-note--warning {
  border-color: rgb(var(--v-theme-warning), 0.25);
  background: rgb(var(--v-theme-warning), 0.08);
}

.guide-note--secondary {
  border-color: rgb(var(--v-theme-secondary), 0.25);
  background: rgb(var(--v-theme-secondary), 0.08);
}

.code-example {
  overflow-x: auto;
  padding: 14px;
  margin-top: 16px;
  border-radius: 12px;
  background: rgb(var(--v-theme-on-surface), 0.06);
  color: rgb(var(--v-theme-on-surface));
  font-size: 0.82rem;
  line-height: 1.6;
  white-space: pre;
}

.code-example code {
  font-family: Consolas, 'Courier New', monospace;
}

.sample-region {
  padding: 14px;
  border: 1px solid rgb(var(--v-theme-on-surface), 0.16);
  border-radius: 12px;
}

.sample-region p {
  margin-top: 4px;
}

.sample-input {
  width: 100%;
  max-width: 360px;
  padding: 10px 12px;
  border: 1px solid rgb(var(--v-theme-on-surface), 0.38);
  border-radius: 8px;
  color: rgb(var(--v-theme-on-surface));
}

.sample-input:focus-visible {
  outline: 3px solid rgb(var(--v-theme-primary), 0.45);
  outline-offset: 2px;
}

.table-caption {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

.aria-table th,
.aria-table td {
  padding: 12px 16px;
  text-align: left;
  vertical-align: top;
}

.aria-table th[scope='row'] {
  white-space: nowrap;
}

@media (max-width: 600px) {
  .aria-table th,
  .aria-table td {
    padding: 10px 8px;
  }

  .aria-table th[scope='row'] {
    white-space: normal;
  }
}
</style>
