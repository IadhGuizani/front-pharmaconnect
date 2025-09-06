<template>
  <b-overlay :show="showLoading" spinner-variant="primary">
    <Card :componentName="$options.entity" :breadcrumbData="breadcrumbData" :filterData="filterData" />
    <List :componentName="$options.entity" :breadcrumbData="breadcrumbData" :filterData="filterData" />
  </b-overlay>
</template>

<script>
import Card from '@/views/components/card/Card.vue';
import List from '@/views/components/list/List.vue';

export default {
  name: 'SeriesLineCard',
  entity: 'SeriesLine',
  props: {
    seriesHeaderNo: {
      type: String,
      required: true,
    },
  },
  components: {
    Card,
    List
  },
  data() {
    return {
      showLoading: false,
      breadcrumbData: {
        title: "Lignes De Souche",
        route: [
          {
            text: 'Configuration',
          },
          {
            text: 'Lignes De Souche',
            active: true,
          },
        ],
        withFilter: false
      },
      filterData: {
        documentNo: this.seriesHeaderNo
      }
    }
  },
}
</script>