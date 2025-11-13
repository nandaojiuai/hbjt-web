<template>
  <div ref="chartContainer" :style="containerStyle"></div>
</template>

<script setup>
import {ref, onMounted, watch} from 'vue';
import echarts from '@/utils/echarts-common.js';

const props = defineProps({
  chartData: {
    type: Array,
    required: true,
  },
  legendData: {
    type: Array,
    default: () => [],
  },
  width: {
    type: String,
    default: '',
  },
  height: {
    type: String,
    default: '',
  },
});

const chartContainer = ref(null);
let chartInstance = null;
const containerStyle = {
  width: props.width,
  height: props.height,
};

const initChart = () => {
  if (chartInstance) {
    chartInstance.dispose();
  }
  chartInstance = echarts.init(chartContainer.value);
  // console.log(props.chartData, '这是chars');
  const option = {
    series: [
      {
        name: '',
        type: 'pie',
        radius: ['50%', '70%'],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: 'center',
          fontSize: 16,
          fontWeight: 'bold',
          formatter: function (params) {
            return `{a|${params.percent}%}\n{b|${params.name}}`;
          },
          rich: {
            a: {
              fontSize: 18,
              color: '#000000',
              lineHeight: 20,
              fontWeight: 'bold',
            },
            b: {
              fontSize: 13,
              color: '#666',
              lineHeight: 20,
            },
          },
        },
        emphasis: {
          label: {
            show: true,
            rich: {
              a: {
                fontSize: 24,
                color: '#000000',
                lineHeight: 20,
                fontWeight: 'bold',
              },
              b: {
                fontSize: 14,
                color: '#666',
                lineHeight: 20,
              },
            },
          },
        },
        data: props.chartData.map(item => ({
          value: item.value,
          name: item.name,
          total: item.total,
          itemStyle: {
            color: item.color, // 使用数据中的颜色字段，并去除可能存在的多余空格
          },
        }))
      },
    ],
  };

  chartInstance.setOption(option);
};

onMounted(() => {
  initChart();
});

watch(
    () => [props.chartData, props.legendData, props.colors],
    () => {
      initChart();
    },
    {deep: true}
);
</script>

<style scoped></style>
