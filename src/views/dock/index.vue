<!--水运码头首页大屏-->
<template>
  <div id="container"></div>
  <div class="top-cards">
    <div class="card blue">
      <div class="icon "><img alt="" src="@/assets/dock/sy.png"></div>
      <div class="info">
        <div class="num">16</div>
        <div class="label">水运企业数</div>
      </div>
    </div>
    <div class="card green">
      <div class="icon "><img alt="" src="@/assets/dock/cb.png"></div>
      <div class="info">
        <div class="num">85</div>
        <div class="label">水运船舶数</div>
      </div>
    </div>
    <div class="card orange">
      <div class="icon "><img alt="" src="@/assets/dock/mt.png">️</div>
      <div class="info">
        <div class="num">28</div>
        <div class="label">码头站点</div>
      </div>
    </div>
    <div class="card lightblue">
      <div class="icon "><img alt="" src="@/assets/dock/hd.png"></div>
      <div class="info">
        <div class="num">2</div>
        <div class="label">航道数</div>
      </div>
    </div>
  </div>
  <div class="donut-card">
    <div class="card-title">
      <div class="gre"></div>
      水运船舶统计
    </div>
    <div ref="donut" class="chart"></div>
  </div>
</template>
<script setup>
import {onBeforeUnmount, onMounted, onUnmounted, ref} from "vue";
import {useAMap} from '@/utils/useAMap'
import * as echarts from "echarts";

let map = null;
const donut = ref(null)
let donutChart
const donutData = [
  {value: 23, name: '客运', itemStyle: {color: '#05BE84'}},
  {value: 52, name: '货轮', itemStyle: {color: '#FF9C04'}},
  {value: 5, name: '其他', itemStyle: {color: '#FFE897'}}
]

//水运船舶统计饼图渲染
function getDonutOption(data) {
  const total = data.reduce((sum, item) => sum + (item.value || 0), 0);
  return {
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        const {name, value} = params;
        const percent = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';
        return `${name}<br/>数量：${value}<br/>占比：${percent}%`;
      }
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      left: '0%',
      top: 'center',
      data: data.map(item => item.name),
      formatter: (name) => {
        const item = data.find(d => d.name === name);
        if (!item) return name;
        const percent = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0';
        return `${name}  ${item.value}  ${percent}%`;
      },
      textStyle: {
        fontSize: 14,
        color: '#333',
        rich: {
          name: {width: 80},
          value: {width: 30, align: 'right'},
          percent: {width: 40, align: 'right', color: '#05BE84'}
        }
      },
      itemWidth: 12,
      itemHeight: 12,
      itemGap: 12,
      selectedMode: 'multiple',
    },
    series: [
      {
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['70%', '50%'], // 向右偏移，给 legend 留空间
        avoidLabelOverlap: false,
        label: {show: false},
        labelLine: {show: false},
        emphasis: {
          scale: true,
          label: {show: false}
        },
        data: data
      },
      {
        // 中心文本
        type: 'pie',
        radius: ['0%', '40%'],
        center: ['70%', '50%'],
        label: {
          position: 'center',
          formatter: () => `{totalNum|${total}}\n\n{totalCount|总共}`,
          rich: {
            totalNum: {
              fontSize: 22,
              fontWeight: 600,
              color: '#333'
            },
            totalCount: {
              fontSize: 16,
              fontWeight: 400,
              color: '#999'
            }
          }
        },
        data: [{value: 1, name: ''}],
        silent: true,           // 禁止所有交互
        hoverAnimation: false,  // 防止动画
        itemStyle: {
          color: '#f0fbff'
        }
      }
    ]
  }
}

async function fetchPolygonData() {
  // 模拟地图经纬度接口请求
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          path: [
            [109.017428, 32.698240],
            [109.020533, 32.696804],
            [109.024217, 32.700393],
            [109.020703, 32.701340]
          ],
          strokeColor: "#c0bdda",
          fillColor: '#e4a4a1',
        },
      ]);
    }, 1000);
  });
}

function addPolygonsToMap(map, polygons) {
  polygons.forEach(polygonOptions => {
    const polygon = new AMap.Polygon({
      ...polygonOptions,
      strokeWeight: 6,
      strokeOpacity: 0.2,
      fillOpacity: 0.4,
      zIndex: 50,
    });
    polygon.setMap(map);
  });
}

onMounted(async () => {
  try {
    const initAMap = useAMap()
    const AMap = await initAMap()
    map = new AMap.Map('container', {
      zoom: 15,
      center: [109.014633, 32.693053],
      viewMode: '3D'
    })
    // 初始化货运邮运单数环形图
    donutChart = echarts.init(donut.value)
    donutChart.setOption(getDonutOption(donutData))
    // 响应式重绘
    window.addEventListener('resize', donutChart?.resize())
    // 获取多边形数据并添加到地图上
    const polygonsData = await fetchPolygonData();
    addPolygonsToMap(map, polygonsData);
  } catch (err) {
    console.error('地图加载失败', err)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', donutChart?.resize())
  donutChart?.dispose()
})
onUnmounted(() => {
  map?.destroy();
});
</script>


<style lang="scss" scoped>
#container {
  width: 100%;
  height: 100vh;
  position: relative;
}

.top-cards {
  position: fixed;
  display: flex;
  flex-wrap: wrap;
  bottom: 90px;
  left: 20px;
  width: 492px;
  height: 226px;
  padding: 16px 20px;
  background: #fff;
  border-radius: 8px;
  gap: 15px;

  .card {
    height: 92px;
    width: 225px;
    display: flex;
    align-items: center;
    padding-left: 9px;
    background: #fff;
    border-radius: 8px;
    min-height: 92px;

    .icon {
      width: 64px;
      height: 64px;

      img {
        width: 100%;
        height: 100%;
        margin-right: 15px;
      }
    }


    .info .num {
      color: #4a5250;
      font-size: 22px;
      font-weight: bold;
    }

    .info .label {
      color: #535250;
      font-size: 16px;
    }
  }

  .blue {
    background: #ebf9fe;
  }

  .green {
    background: #e8fff8;
  }

  .orange {
    background: #fff4e5;
    color: #ff9800;
  }

  .yellow {
    background: #fff6e8;
  }

  .lightblue {
    background: #ebf9fe;
  }
}

.donut-card {
  position: fixed;
  left: 580px;
  bottom: 90px;
  width: 349px;
  height: 224px;
  border-radius: 8px;
  background: #ffffff;
  padding: 16px 16px;
  display: flex;
  flex-direction: column;
}

.card-title {
  font-size: 20px;
  color: #333333;
  display: flex;
  align-items: center;
  font-weight: bold;

  .gre {
    width: 4px;
    height: 16px;
    background: #05be84;
    margin-right: 5px;
  }
}

.chart {
  flex: 1;
  height: 160px;
  min-height: 140px;
}
</style>
