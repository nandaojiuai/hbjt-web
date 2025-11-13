<template>
  <div ref="chartRefWather" :style="containerStyle"></div>
</template>

<script setup>
import {onMounted, ref, watch} from 'vue';
import echarts from '@/utils/echarts-common.js';
// 颜色映射
const colorMap = {
  '轻微': '#00C08E',
  '一般': '#0DA3FC',
  '重大': '#FF4F39',
  '较大': '#FF8606'
};

const chartRefWather = ref(null);
const props = defineProps({
  watherData: {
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
const initChart = () => {
  if (chartInstance) {
    chartInstance.dispose();
  }

  chartInstance = echarts.init(chartRefWather.value);
  if (!props.watherData || props.watherData.length === 0) {
    const noDataOption = {
      title: {
        text: '天气情况暂无数据',
        left: 'center',
        top: 'center',
        textStyle: {
          color: '#666',
          fontSize: 16
        }
      }
    };
    chartInstance.setOption(noDataOption);
    return;
  }
  //设置柱状颜色 映射类型
  const legendNames = ['轻微', '一般', '重大', '较大'];
  const seriesData = legendNames.map((severity, index) => ({
    name: severity,
    type: 'bar',
    data: props.watherData.map(item => item.value[index]),
    itemStyle: {
      color: colorMap[severity],
      borderRadius: [3, 3, 0, 0]
    },
  }));
  // 计算 y 轴的最大值
  let maxValue = 0;
  props.watherData.forEach(item => {
    item.value.forEach(val => {
      if (val > maxValue) {
        maxValue = val;
      }
    });
  });
  const option = {
    title: {
      text: '天气情况',
      left: 'left'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: "1%",
      right: "1%",
      bottom: "10%",
      containLabel: true,
    },
    legend: {
      data: ['轻微', '一般', '重大', '较大'],
      top: '0%',
      left: '25%',
    },
    xAxis: {
      type: 'category',
      data: props.watherData.map(item => item.name),
      axisTick: {
        alignWithLabel: true
      }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: maxValue,
      interval: 100,
      axisLabel: {
        formatter: '{value}'
      },
      splitLine: {show: false},
    },
    series: seriesData,
  };

  chartInstance.setOption(option);
}
onMounted(() => {
  initChart();
});
watch(
    () => [props.watherData],
    () => {
      initChart();
    },
    {deep: true}
);
</script>

<style scoped>
</style>
