export const SIDE_NAV_ITEMS = [
{ id: 'menu-1', label: '메뉴 1', to: '/menu-1', disabled: false },
{ id: 'menu-2', label: '메뉴 2', to: '/menu-2', disabled: false },
{ id: 'menu-3', label: '메뉴 3', to: '/menu-3', disabled: false },
{ id: 'menu-4', label: '메뉴 4', to: '/menu-4', disabled: true },
{ id: 'menu-5', label: '메뉴 5', to: '/menu-5', disabled: false },
]

‐--------

export const MY_PAGE_ITEMS = [
{ id: 'profile', label: '내 정보', to: '/mypage/profile', disabled: false },
{ id: 'security', label: '보안 설정', to: '/mypage/security', disabled: false },
{ id: 'notifications', label: '알림 설정', to: '/mypage/notifications', disabled: false },
]

------
[SideNav.vue]

<script setup>
import { useRoute } from 'vue-router'

defineProps({
items: {
type: Array,
default: () => [],
},
})

const route = useRoute()

const normalizePath = (path) => {
if (!path || typeof path !== 'string') return ''
if (path === '/') return '/'
return path.replace(//+$`/, '')
}

const isItemActive = (item) => {
if (!item.to || item.disabled || typeof item.to !== 'string') return false

const targetPath = normalizePath(item.to)
const currentPath = normalizePath(route.path)

if (!targetPath || !currentPath) return false
if (targetPath === '/') return currentPath === '/'

return currentPath === targetPath || currentPath.startsWith(``${targetPath}/`)
}

const handleLinkClick = (event, item, navigate) => {
if (item.disabled) {
event.preventDefault()
return
}
navigate(event)
}
</script>

<template>
<nav class="side-nav" aria-label="사이드 내비게이션">
<ul class="side-nav__list">
<li v-for="item in items" :key="item.id" class="side-nav__item">
<router-link v-slot="{ href, navigate }" :to="item.to" custom>
<a
:href="item.disabled ? undefined : href"
class="side-nav__link"
:class="{
'is-actived': isItemActive(item),
'is-disabled': Boolean(item.disabled),
}"
:aria-disabled="item.disabled ? 'true' : undefined"
:tabindex="item.disabled ? -1 : undefined"
@click="(event) => handleLinkClick(event, item, navigate)"
>
{{ item.label }}
</a>
</router-link>
</li>
</ul>
</nav>
</template>

<style scoped>
.side-nav {
width: 220px;
padding: 12px 8px;
}

.side-nav__list {
display: flex;
flex-direction: column;
gap: 4px;
margin: 0;
padding: 0;
list-style: none;
}

.side-nav__link {
display: flex;
align-items: center;
padding: 10px 12px;
border-radius: 6px;
color: #344054;
text-decoration: none;
}

.side-nav__link:hover:not(.is-disabled) {
background-color: #f2f4f7;
}

.side-nav__link.is-actived {
background-color: #eff8ff;
color: #175cd3;
font-weight: 600;
}

.side-nav__link.is-disabled {
color: #98a2b3;
opacity: 0.6;
cursor: not-allowed;
pointer-events: none;
}
</style>


------

[ContentArea.vue]

<script setup>
import { computed } from 'vue'

const props = defineProps({
gap: {
type: [Number, String],
default: 16,
},
})

const contentStyle = computed(() => {
const value = typeof props.gap === 'number' ? ${props.gap}px : props.gap
return {
'--content-gap': value,
}
})
</script>

<template>
<div class="content-area" :style="contentStyle">
<slot />
</div>
</template>

<style scoped>
.content-area {
display: flex;
flex-direction: column;
gap: var(--content-gap, 16px);
}
</style>



--------


[MainLayout.vue]

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SideNav from '../components/SideNav.vue'
import { SIDE_NAV_ITEMS } from '../data/sideNavMenu'

const route = useRoute()
const contentRef = ref(null)

watch(
() => route.fullPath,
() => {
if (contentRef.value) {
contentRef.value.scrollTop = 0
}
},
)
</script>

<template>
<div class="main-layout">
<aside class="main-layout__aside">
<SideNav :items="SIDE_NAV_ITEMS" />
</aside>

<main ref="contentRef" class="main-layout__content">
<router-view />
</main>
</div>
</template>

<style scoped>
.main-layout {
display: flex;
height: 100dvh;
min-height: 0;
overflow: hidden;
}

.main-layout__aside {
flex-shrink: 0;
border-right: 1px solid #e4e7ec;
background-color: #fff;
overflow-y: auto;
}

.main-layout__content {
flex: 1 1 auto;
min-width: 0;
min-height: 0;
padding: 20px;
overflow-y: auto;
}
</style>

--------

[MaypageLayout.vue]

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SideNav from '../components/SideNav.vue'
import { MY_PAGE_ITEMS } from '../data/myPageMenu'

const props = defineProps({
items: {
type: Array,
default: () => MY_PAGE_ITEMS,
},
contentGap: {
type: [Number, String],
default: 20,
},
maxWidth: {
type: [Number, String],
default: 960,
},
})

const route = useRoute()
const contentRef = ref(null)

const contentStyle = computed(() => {
const gapValue = typeof props.contentGap === 'number' ? ${props.contentGap}px: props.contentGap const widthValue = typeof props.maxWidth === 'number' ? ``${props.maxWidth}px : props.maxWidth

return {
'--mypage-gap': gapValue,
'--mypage-max-width': widthValue,
}
})

watch(
() => route.fullPath,
() => {
if (contentRef.value) {
contentRef.value.scrollTop = 0
}
},
)
</script>

<template>
<div class="mypage-layout">
<aside class="mypage-layout__aside">
<SideNav :items="items" />
</aside>

<main ref="contentRef" class="mypage-layout__main" :style="contentStyle">
<div class="mypage-layout__inner">
<router-view />
</div>
</main>
</div>
</template>

<style scoped>
.mypage-layout {
display: flex;
height: 100dvh;
min-height: 0;
overflow: hidden;
}

.mypage-layout__aside {
flex-shrink: 0;
border-right: 1px solid #e4e7ec;
background-color: #fff;
overflow-y: auto;
}

.mypage-layout__main {
flex: 1 1 auto;
min-width: 0;
min-height: 0;
padding: 24px;
overflow-y: auto;
}

.mypage-layout__inner {
display: flex;
flex-direction: column;
gap: var(--mypage-gap, 20px);
max-width: var(--mypage-max-width, 960px);
}
</style>

--------

[Router]

import MyPageLayout from '../layouts/MyPageLayout.vue'

export const myPageRoutes = [
{
path: '/mypage',
component: MyPageLayout,
redirect: '/mypage/profile',
children: [
{
path: 'profile',
name: 'MyPageProfile',
component: () => import('../views/mypage/ProfileView.vue'),
},
{
path: 'security',
name: 'MyPageSecurity',
component: () => import('../views/mypage/SecurityView.vue'),
},
{
path: 'notifications',
name: 'MyPageNotifications',
component: () => import('../views/mypage/NotificationsView.vue'),
},
 ],
},
]



