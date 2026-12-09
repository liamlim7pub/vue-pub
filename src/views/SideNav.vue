
export const SIDE_NAV_ITEMS = [
{ id: 'dashboard', label: '대시보드', to: '/dashboard', disabled: false },
{ id: 'meetings', label: '회의 관리', to: '/meetings', disabled: false },
{ id: 'members', label: '멤버 관리', to: '/members', disabled: false },
{ id: 'analytics', label: '통계 리포트', to: '/analytics', disabled: true },
{ id: 'settings', label: '환경 설정', to: '/settings', disabled: false },
]

-------

<script setup>
import SideNav from './SideNav.vue'
import { SIDE_NAV_ITEMS } from './sideNavMenu'
</script>

<template>
<SideNav :items="SIDE_NAV_ITEMS" />
</template>

------

<script setup>
import { useRoute } from 'vue-router'

defineProps({
items: {
type: Array,
default: () => [],
},
})

const route = useRoute()

const isItemActive = (item) => {
if (!item.to || item.disabled) return false
return route.path === item.to || route.path.startsWith(${item.to}/)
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


