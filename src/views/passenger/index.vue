<!--客货邮首页大屏-->
<template>
  <div class="dashboard-screen">
    <div class="top-row">
      <div class="left-cards">
        <div class="stat-card green">
          <div class="stat-card-l">
            <img alt="" src="@/assets/passenger/renwu.png">
          </div>
          <div class="stat-card-r">
            <div class="num">5</div>
            <div class="label">机构货运营运公司数</div>
          </div>
        </div>
        <div class="stat-card blue">
          <div class="stat-card-l">
            <img alt="" src="@/assets/passenger/jiqiren.png">
          </div>
          <div class="stat-card-r">
            <div class="num">20050</div>
            <div class="label">客货邮运营里程</div>
          </div>
        </div>
        <div class="stat-card orange">
          <div class="stat-card-l">
            <img alt="" src="@/assets/passenger/jiqiren.png">
          </div>
          <div class="stat-card-r">
            <div class="num">20050</div>
            <div class="label">客货邮线路数</div>
          </div>
        </div>
      </div>

      <div class="donut-widgets">
        <div class="donut-card">
          <div class="card-title">
            <div class="gre"></div>
            货运邮车辆
          </div>
          <div ref="donut1" class="chart"></div>
        </div>
        <div class="donut-card">
          <div class="card-title">
            <div class="gre"></div>
            货运邮站点
          </div>
          <div ref="donut2" class="chart"></div>
        </div>
        <div class="donut-card">
          <div class="card-title">
            <div class="gre"></div>
            货运邮运单数
          </div>
          <div ref="donut3" class="chart"></div>
        </div>
      </div>
    </div>

    <div class="bottom-row">
      <div class="area-card">
        <div class="area-title">
          <div class="gre"></div>
          货物订单数量统计 - 30天
        </div>
        <div ref="areaChart" class="area-chart"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref, onMounted, onBeforeUnmount} from 'vue'
import * as echarts from 'echarts'

const donut1 = ref(null)
const donut2 = ref(null)
const donut3 = ref(null)
const areaChart = ref(null)

let donutChart1, donutChart2, donutChart3, areaChartInstance


const donutData1 = [
  {
    value: 60,
    name: '纯电车',
    itemStyle: {color: '#05be84'}
  },
  {
    value: 20,
    name: '燃油车',
    itemStyle: {color: '#febf1e'}
  },
  {
    value: 20,
    name: '其他',
    itemStyle: {color: '#ffe897'}
  }
]
const donutData2 = [
  {
    value: 20,
    name: '县级',
    itemStyle: {color: '#1e92fe'}
  },
  {
    value: 18,
    name: '镇级',
    itemStyle: {color: '#05be84'}
  },
  {
    value: 5,
    name: '村级',
    itemStyle: {color: '#6facc4'}
  },
  {
    value: 22,
    name: '区级',
    itemStyle: {color: '#ffe897'}
  }
]
const donutData3 = [
  {value: 23, name: '快递', itemStyle: {color: '#05BE84'}},
  {value: 52, name: '农产品', itemStyle: {color: '#FF9C04'}},
  {value: 100, name: '生鲜冷链', itemStyle: {color: '#0075FE'}},
  {value: 5, name: '大宗物资', itemStyle: {color: '#FFC78F'}},
  {value: 5, name: '其他', itemStyle: {color: '#FFE897'}}
]

// 生成 30 天示例 x/y 数据
function genThirtyDays() {
  const labels = []
  const values = []
  const start = new Date()
  start.setDate(start.getDate() - 29)
  for (let i = 0; i < 30; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    const mm = (d.getMonth() + 1).toString().padStart(2, '0')
    const dd = d.getDate().toString().padStart(2, '0')
    labels.push(`${mm}-${dd}`)
    // 随机或按实际填充
    values.push(Math.round(20 + Math.random() * 90))
  }
  return {labels, values}
}

onMounted(() => {
  // 初始化客货邮车辆环形图
  donutChart1 = echarts.init(donut1.value)
  donutChart1.setOption(getDonutOption(donutData1))

  // 初始化客货邮站点环形图
  donutChart2 = echarts.init(donut2.value)
  donutChart2.setOption(getDonutOption(donutData2))

  // 初始化货运邮运单数环形图
  donutChart3 = echarts.init(donut3.value)
  donutChart3.setOption(getDonutOption2(donutData3))

  // 初始化面积图
  areaChartInstance = echarts.init(areaChart.value)
  const {labels, values} = genThirtyDays()
  areaChartInstance.setOption(getAreaOption(labels, values))

  // 响应式重绘
  window.addEventListener('resize', resizeAll)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeAll)
  donutChart1?.dispose()
  donutChart2?.dispose()
  donutChart3?.dispose()
  areaChartInstance?.dispose()
})

function resizeAll() {
  donutChart1?.resize()
  donutChart2?.resize()
  donutChart3?.resize()
  areaChartInstance?.resize()
}

//货运邮车辆/客货邮站点环形图
function getDonutOption(data) {
  const total = data.reduce((sum, item) => sum + (item.value || 0), 0);

  return {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      show: false // 不显示图例
    },
    series: [
      {
        type: 'pie',
        radius: ['48%', '68%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        silent: false,
        label: {
          show: true,
          position: 'outside', // 标签在外部
          formatter: '{b}\n{d}%',
          fontSize: 17,
          fontWeight: 600,
          color: '#3D3D3D'
        },
        labelLine: {
          show: true,
          length: 16,
          length2: 10,
          lineStyle: {
            width: 1,
          }
        },
        emphasis: {
          scale: true,
          label: {
            show: true
          }
        },
        data
      },
      {
        // 中心文本（白色圆盘 + 文本）
        type: 'pie',
        radius: ['0%', '38%'],
        center: ['50%', '50%'],
        label: {
          position: 'center',
          formatter: () => `{totalNum|${total}}\n\n{totalCount|总共}`,
          rich: {
            totalNum: {
              fontSize: 22, // 设置"total"的字体大小
              fontWeight: 600,
              color: '#3D3D3D',
            },
            totalCount: {
              fontSize: 18, // 设置"总共"的字体大小
              fontWeight: 400,
              color: '#3D3D3D'
            }
          }
        },
        data: [{value: 1, name: ''}],
        silent: true,           // 禁止所有交互
        hoverAnimation: false,  // 防止动画
        itemStyle: {
          color: '#e8fbff' // 白色背景
        }
      }
    ]
  }
}

// 货运邮运单数环形图
function getDonutOption2(data) {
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

//货物订单数量统计-30天折线图
function getAreaOption(xData, yData) {
  return {
    grid: {
      left: 40,
      right: 20,
      top: 30,
      bottom: 30
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#ffffff',
      formatter: function (params) {
        if (!params || !params.length) return ''
        const p = params[0]
        return `${p.axisValue}<br/>订单数: ${p.data}`
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: xData,
      axisLine: {show: false},
      axisTick: {show: false},
      axisLabel: {color: '#666'}
    },
    yAxis: {
      type: 'value',
      min: 0,
      axisLine: {show: false},
      axisTick: {show: false},
      splitLine: {
        lineStyle: {type: 'dashed', color: '#eee'}
      },
      axisLabel: {color: '#666'}
    },
    series: [
      {
        name: '订单数',
        type: 'line',
        data: yData,
        smooth: true,
        symbol: 'none',
        areaStyle: {
          // 渐变色填充
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {offset: 0, color: '#6bdab9'},
              {offset: 1, color: '#f6fdfb'}
            ]
          }
        },
        lineStyle: {
          width: 2,
          color: '#6bdab9'
        },
        itemStyle: {
          borderWidth: 2
        }
      }
    ],
  }
}
</script>

<style lang="scss" scoped>
.dashboard-screen {
  padding: 16px;
  background: #f6f8f7;
  min-height: 100%;
  box-sizing: border-box;
}

.top-row {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.left-cards {
  padding: 16px;
  background: #ffffff;
  min-width: 280px;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 370px;
}

.stat-card {
  display: flex;
  align-items: center;
  border-radius: 8px;
  padding: 24px;
  min-width: 248px;
  color: #fff;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.stat-card-l {
  width: 28px;
  height: 28px;
  margin-right: 20px;

  img {
    width: 100%;
    height: 100%;
  }
}

.stat-card .num {
  font-size: 24px;
  font-weight: 700;
}

.stat-card .label {
  margin-top: 6px;
  font-size: 16px;
}

.stat-card.green {
  background: linear-gradient(90deg, #2fb36f, #2bbf86);
}

.stat-card.blue {
  background: linear-gradient(90deg, #2b9fe8, #2176d9);
}

.stat-card.orange {
  background: linear-gradient(90deg, #ff8a65, #ff7043);
}

/* 右侧 donut 区域 */
.donut-widgets {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.donut-card {
  background: #ffffff;
  border-radius: 5px;
  padding: 12px 16px;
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

/* 底部面积图 */
.bottom-row {
  margin-top: 8px;
}

.area-card {
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
  min-height: 435px;
}

.area-title {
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

.area-chart {
  width: 100%;
  min-height: 410px;
}
</style>
