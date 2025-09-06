<template>

    <b-overlay :show="showLoading" spinner-variant="primary">

        <List :componentName="$options.entity" :onlyListComponent="true"/>

    </b-overlay>
</template>

<script>

import List from '@/views/components/list/List.vue';

export default {
    name: 'GeneralBusinessPostingGroupList',
    entity: 'GeneralBusinessPostingGroup',
    components: {
        List
    },
    data() {
        return {
            showLoading: false,
        }
    },
}
</script>

<style lang="scss" scoped>
@import '@core/scss/vue/libs/vue-select.scss';

.v-select .vs__dropdown-menu {
    z-index: 1050;
    position: relative;
}
</style>