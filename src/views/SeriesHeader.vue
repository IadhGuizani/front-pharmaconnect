<template>
 
  <b-overlay :show="showLoading" spinner-variant="primary">
    <b-modal hide-footer ref="modal-series-lines" title="" scrollable size="xl">
      <SeriesLine :seriesHeaderNo="seriesHeaderNo" />
    </b-modal>

    <Card :componentName="$options.entity" />
    <List :componentName="$options.entity" :agGridData="agGridData" :retrieveDataFromParent="true" />
  </b-overlay>
</template>

<script>

import Card from '@/views/components/card/Card.vue';
import List from '@/views/components/list/List.vue';
import SeriesLine from './SeriesLine.vue';
import BLinkCellRenderer from './components/ag-grid/BLinkCellRenderer.vue';

export default {
  name: 'SeriesHeaderCard',
  entity: 'SeriesHeader',
  components: {
    Card,
    List,
    SeriesLine
  },
  data() {
    return {
      seriesHeaderNo: "",
      showLoading: false,
      agGridData: {
        columnDefs: [
          {
            headerName: "Code",
            field: "no",
          },
          {
            headerName: "Description",
            field: "description",
          },
          {
            hide: !this.$can("READ", "SeriesLine"),
            headerName: "#",
            cellRendererFramework: 'BLinkCellRenderer',
            cellRendererParams: { linkClicked: this.openSeriesLines, }
          },
        ],
        rows: []
      },
    }
  },
  methods: {
    openSeriesLines(data) {
      this.seriesHeaderNo = data.no;
      this.$refs["modal-series-lines"].show();
    },
    async loadData() {
      this.showLoading = true;
      try {
        let response = await this.$http.get('series_header');
        this.agGridData.rows = response.data;
      } finally {
        this.showLoading = false;
      }
    }
  },
  created() {
    // Register the cell renderer component
    this.$options.components.BLinkCellRenderer = BLinkCellRenderer;
    this.loadData();
  }
}
</script>