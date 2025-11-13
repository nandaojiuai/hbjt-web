<template>
  <div class="carChart-tit">
    事故车辆类型统计
  </div>
  <div class="car-btn">
    <div
        v-for="(type, index) in types"
        :key="index"
        :class="['car-btn-left', { selected: selectedIndex === index }]"
        @click="selectType(index)"
        :data-type="type"
    >
      {{ type === 'motor' ? '机动车' : '非机动车' }}
    </div>
  </div>
  <div ref="chartCarref" :style="containerStyle"></div>
</template>

<script setup>
import {onMounted, ref, watch} from 'vue';
import echarts from '@/utils/echarts-common.js';

const chartCarref = ref(null);
const types = ['motor', 'non-motor'];
const selectedIndex = ref(0);

const emit = defineEmits(['carSelected']);

const selectType = (index) => {
  selectedIndex.value = index;
  const selectedType = types[index];
  emit('carSelected', selectedType);
}
const props = defineProps({
  carData: {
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

const containerStyle = computed(() => ({
  width: props.width,
  height: props.height,
}));

let chartInstance = null;

const initChart = () => {
  if (chartInstance) {
    chartInstance.dispose();
  }
  chartInstance = echarts.init(chartCarref.value);
  if (!props.carData || props.carData.length === 0) {
    const noDataOption = {
      title: {
        text: '暂无数据',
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
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(0, 0, 0, 0)',
        }
      },
      formatter: function (params) {
        let tooltipText = '';
        params.forEach(function (item) {
          if (item.seriesName === "机动车") {
            tooltipText += `${item.name}:${item.data} 同比 ${params[1].value}%<br/>`;
          }
        });
        return tooltipText;
      }
    },
    xAxis: {
      type: 'category',
      data: props.carData.map(item => item.type),
      axisLabel: {
        fontSize: 12,
        interval: 0,
        rotate: 40
      },
      axisTick: {
        alignWithLabel: true
      }
    },
    yAxis: [
      {
        type: 'value',
        name: '',
        position: 'left',
        max: Math.max(...props.carData.map(item => item.motor)),
        interval: Math.max(...props.carData.map(item => item.motor)) / 5,
        axisLabel: {
          formatter: '{value}'
        },
        splitLine: {show: false},
      },
      {
        type: 'value',
        name: '',
        position: 'right',
        max: Math.max(...props.carData.map(item => item.nonMotor)),
        interval: Math.max(...props.carData.map(item => item.nonMotor)) / 5,
        axisLabel: {
          formatter: '{value}%'
        },
        splitLine: {show: false},
      }
    ],
    grid: {
      left: "1%",
      right: "1%",
      bottom: "10%",
      top: "8%",
      containLabel: true,
    },
    series: [
      {
        name: '机动车',
        type: 'bar',
        yAxisIndex: 0,
        barWidth: '40%',
        data: props.carData.map(item => item.motor),
        itemStyle: {
          color: '#2f7ed8',
          borderRadius: [3, 3, 0, 0]
        }
      },
      {
        name: '非机动车',
        type: 'line',
        yAxisIndex: 1,
        itemStyle: {
          color: "orange"
        },
        lineStyle: {
          width: 2
        },
        symbol: "circle",
        data: props.carData.map(item => item.nonMotor)
      }
    ]
  };

  chartInstance.setOption(option);
};

onMounted(() => {
  initChart();
});

watch(
    () => [props.carData],
    () => {
      initChart();
    },
    {deep: true}
);
</script>

<style scoped lang="scss">
.carChart-tit {
  font-size: 16px;
  color: #031F4A;
  font-weight: bold;
}

.car-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 252px;
  height: 42px;
  background: #F6F6F6;
  border-radius: 4px;
  padding: 6px;
  margin-top: 15px;

  .car-btn-left {
    cursor: pointer;
    width: 120px;
    height: 30px;
    border-radius: 4px;
    color: #004EBF;
    text-align: center;
    line-height: 30px;
    font-size: 14px;
  }

  .car-btn-left.selected {
    background: #004EBF;
    color: white;
  }
}
</style>
