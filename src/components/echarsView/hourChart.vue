<template>
  <div ref="chartRefHour" :style="containerStyle"></div>
</template>

<script setup>
import {onMounted, ref, watch} from 'vue';
import echarts from '@/utils/echarts-common.js';

const chartRefHour = ref(null);
const props = defineProps({
  hourData: {
    type: Array,
    required: true,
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

const containerStyle = {
  width: props.width,
  height: props.height,
};

let chartInstance = null;
// 计算最大值用于y轴的最大值和间隔
const overallMax = computed(() => {
  const maxMinorNum = Math.max(...props.hourData.map(item => item.minorNum));
  const maxGeneralNum = Math.max(...props.hourData.map(item => item.generalNum));
  return Math.max(maxMinorNum, maxGeneralNum);
});

const initChart = () => {
  if (chartInstance) {
    chartInstance.dispose();
  }
  chartInstance = echarts.init(chartRefHour.value);
  const option = {
    title: {
      text: '事故多发时段统计',
      left: 'left',
      color: '#031F4A',
      fontWeight: 'bold',
      fontSize: '16px',
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(0, 0, 0, 0)', // 设置透明色以隐藏横杠
        }
      }
    },
    legend: {
      data: ['轻微', '一般'],
      top: '0%',
      right: '0%',
    },
    grid: {
      left: "1%",
      right: "1%",
      bottom: "10%",
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: props.hourData.map(item => item.period),
      axisTick: {
        alignWithLabel: true
      },
      axisLabel: {
        fontSize: 12,
        interval: 0,
        rotate: 40
      },
      splitLine: {show: false},
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: overallMax.value,
      interval: overallMax.value / 5,
      axisLabel: {
        formatter: '{value}'
      },
      splitLine: {show: false},
    },
    series: [
      {
        name: '轻微',
        type: 'bar',
        data: props.hourData.map(item => item.minorNum),
        itemStyle: {
          color: '#00C08E',
          borderRadius: [3, 3, 0, 0]
        }
      },
      {
        name: '一般',
        type: 'bar',
        data: props.hourData.map(item => item.generalNum),
        itemStyle: {
          color: '#0DA3FC',
          borderRadius: [3, 3, 0, 0]
        }
      }
    ]
  };

  chartInstance.setOption(option);
};

onMounted(() => {
  initChart();
});

watch(
    () => [props.hourData],
    () => {
      initChart();
    },
    {deep: true}
);
</script>

<style scoped>
</style>
