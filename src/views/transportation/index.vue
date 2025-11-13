<!--交通资源及要素首页大屏-->
<template>
  <div class="traffic-dashboard">
    <!-- 顶部指标卡片 -->
    <div class="top-cards">
      <div class="card blue">
        <div class="icon "><img alt="" src="@/assets/transportation/kesan1.png"></div>
        <div class="info">
          <div class="num">16</div>
          <div class="label">普养公路总里程</div>
        </div>
      </div>
      <div class="card green">
        <div class="icon "><img alt="" src="@/assets/transportation/kesan.png"></div>
        <div class="info">
          <div class="num">85.5%</div>
          <div class="label">养护路段数</div>
        </div>
      </div>
      <div class="card orange">
        <div class="icon "><img alt="" src="@/assets/transportation/car_s.png">️</div>
        <div class="info">
          <div class="num">28</div>
          <div class="label">养护人员数</div>
        </div>
      </div>
      <div class="card yellow">
        <div class="icon "><img alt="" src="@/assets/transportation/keer.png"></div>
        <div class="info">
          <div class="num">156</div>
          <div class="label">运营车辆数</div>
        </div>
      </div>
      <div class="card lightblue">
        <div class="icon "><img alt="" src="@/assets/transportation/kesanl.png"></div>
        <div class="info">
          <div class="num">125</div>
          <div class="label">视频监控数</div>
        </div>
      </div>
    </div>

    <!-- 中部布局 -->
    <div class="middle-section">
      <!-- 路网资产统计 -->
      <div class="panel road-assets">
        <div class="panel-title">
          <div class="gre"></div>
          路网资产统计
        </div>
        <div class="road-grid">
          <div class="road-g-l">
            <div class="road-g-l-tit">
              路网总数
              <span class="lw-num">256</span>
            </div>
            <div class="road-g-l-box">
              <div class="road-g-l-item" style="margin-bottom: 14px;background: #d8fcf7">
                <div class="road-g-l-i-l">
                  <img alt="" src="@/assets/transportation/shengdao.png">
                </div>
                <div class="road-g-l-i-r">
                  <div class="road-g-l-i-r-1">5</div>
                  <div class="road-g-l-i-r-2">省道</div>
                </div>
              </div>
              <div class="road-g-l-item" style="background: #ccebf7;">
                <div class="road-g-l-i-l">
                  <img alt="" src="@/assets/transportation/xiandao.png">
                </div>
                <div class="road-g-l-i-r">
                  <div class="road-g-l-i-r-1">26</div>
                  <div class="road-g-l-i-r-2">县道</div>
                </div>
              </div>
              <div class="road-g-l-item" style="background: #fff1dd">
                <div class="road-g-l-i-l">
                  <img alt="" src="@/assets/transportation/xiangdao.png">
                </div>
                <div class="road-g-l-i-r">
                  <div class="road-g-l-i-r-1">100</div>
                  <div class="road-g-l-i-r-2">乡道</div>
                </div>
              </div>
              <div class="road-g-l-item" style="background: #ecfffb;">
                <div class="road-g-l-i-l">
                  <img alt="" src="@/assets/transportation/cundao.png">
                </div>
                <div class="road-g-l-i-r">
                  <div class="road-g-l-i-r-1">108</div>
                  <div class="road-g-l-i-r-2">村道</div>
                </div>
              </div>
            </div>
          </div>
          <div class="road-g-l">
            <div class="road-g-l-tit">
              养护统计
            </div>
            <div class="road-g-l-box">
              <div class="road-g-l-item r-item" style="margin-bottom: 14px;background: #EBF9FE">
                <div class="road-g-l-i-r">
                  <div class="road-g-l-i-r-1">5</div>
                  <div class="road-g-l-i-r-2">养护公司</div>
                </div>
              </div>
              <div class="road-g-l-item r-item" style="background: #E8FFF8;">
                <div class="road-g-l-i-r">
                  <div class="road-g-l-i-r-1">26</div>
                  <div class="road-g-l-i-r-2">养护道工</div>
                </div>
              </div>
              <div class="road-g-l-item r-item" style="background: #FFF6E8">
                <div class="road-g-l-i-r">
                  <div class="road-g-l-i-r-1">100</div>
                  <div class="road-g-l-i-r-2">养护路段</div>
                </div>
              </div>
              <div class="road-g-l-item r-item" style="background: #EBF9FE;">
                <div class="road-g-l-i-r">
                  <div class="road-g-l-i-r-1">108</div>
                  <div class="road-g-l-i-r-2">路长</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- 场站类型统计 -->
      <div class="panel chart-panel">
        <div class="panel-title">
          <div class="gre"></div>
          场站类型统计
        </div>
        <div ref="stationChart" class="chart"></div>
      </div>

      <!-- 车辆类型统计 -->
      <div class="panel chart-panel">
        <div class="panel-title">
          <div class="gre"></div>
          车辆类型统计
        </div>
        <div ref="vehicleChart" class="chart"></div>
      </div>
    </div>

    <!-- 底部布局 -->
    <div class="bottom-section">
      <!-- 货物订单类型统计 -->
      <div class="panel chart-panel" style="width: 454px;height: 338px">
        <div class="panel-title">
          <div class="gre"></div>
          货物订单类型统计
        </div>
        <div ref="orderChart" class="chart" style="height: 320px;"></div>
      </div>

      <!-- 事件统计 -->
      <div class="panel event-panel" style="width: 292px;">
        <div class="panel-title">
          <div class="gre"></div>
          事件统计
        </div>
        <div class="event-summary">
          <div class="total">事件总数 <b>5</b></div>
          <div class="du-box">
            <div class="du-item">
              <div class="du-i-l">待调度</div>
              <div class="du-i-r">5</div>
            </div>
            <div class="du-item">
              <div class="du-i-l" style="color: #FF9C04;">处理中</div>
              <div class="du-i-r">25</div>
            </div>
            <div class="du-item">
              <div class="du-i-l" style="color: #1E92FE;">已完成</div>
              <div class="du-i-r">100</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 车辆预警统计 -->
      <div class="panel chart-panel">
        <div class="panel-title">
          <div class="gre"></div>
          车辆预警统计
        </div>
        <div ref="alarmChart" class="chart" style="height: 290px;"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref, onMounted, onBeforeUnmount} from 'vue'
import * as echarts from 'echarts'

const stationChart = ref(null)
const vehicleChart = ref(null)
const orderChart = ref(null)
const alarmChart = ref(null)

let c1, c2, c3, c4


const donutData1 = [
  {
    value: 60,
    name: '客运场站',
    itemStyle: {color: '#1e92fe'}
  },
  {
    value: 20,
    name: '货运场站',
    itemStyle: {color: '#05be84'}
  },
  {
    value: 20,
    name: '客货邮融合场站',
    itemStyle: {color: '#ffe897'}
  }
]
const donutData2 = [
  {
    value: 60,
    name: '客车',
    itemStyle: {color: '#febf1e'}
  },
  {
    value: 20,
    name: '货车',
    itemStyle: {color: '#05be84'}
  },
  {
    value: 20,
    name: '客货邮融合车辆',
    itemStyle: {color: '#ffe897'}
  }
]
const donutData3 = [
  {value: 23, name: '生鲜时蔬', itemStyle: {color: '#19D4FF'}},
  {value: 52, name: '医药疫苗', itemStyle: {color: '#FF9C04'}},
  {value: 100, name: '普通货物', itemStyle: {color: '#0075FE'}},
  {value: 5, name: '其他', itemStyle: {color: '#FF6A6A'}}
]
//场站类型统计环形图绘制
const getDonutOption = (data) => {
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
        radius: ['50%', '70%'],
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
          length: 6,
          length2: 6,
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
        radius: ['0%', '40%'],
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

// 货物订单类型统计环形图
const getDonutOption2 = (data) => {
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
      right: '0%',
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
        center: ['30%', '50%'], // 向左偏移，给 legend 留空间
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
        center: ['30%', '50%'],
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
//车辆预警统计柱状图
const getDonutOption3 = () => {
  return {
    tooltip: {trigger: 'axis'},
    grid: {left: 40, right: 20, top: 30, bottom: 30},
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      axisLine: {lineStyle: {color: '#ccc'}},
    },
    yAxis: {
      type: 'value',
      splitLine: {lineStyle: {type: 'dashed', color: '#eee'}},
    },
    series: [
      {
        type: 'bar',
        data: [6, 8, 5, 9, 10, 7],
        barWidth: 24,
        itemStyle: {color: '#fbbf24', borderRadius: [12, 12, 0, 0]},
      },
    ],
  }
}
onMounted(() => {
  c1 = echarts.init(stationChart.value)
  c2 = echarts.init(vehicleChart.value)
  c3 = echarts.init(orderChart.value)
  c4 = echarts.init(alarmChart.value)
  //场站类型统计 初始化
  c1.setOption(getDonutOption(donutData1))
  //车辆类型统计 初始化
  c2.setOption(getDonutOption(donutData2))
  //货物订单类型统计 初始化
  c3.setOption(getDonutOption2(donutData3))

  c4.setOption(getDonutOption3())

  window.addEventListener('resize', resizeCharts)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts)
  c1?.dispose()
  c2?.dispose()
  c3?.dispose()
  c4?.dispose()
})

function resizeCharts() {
  c1?.resize()
  c2?.resize()
  c3?.resize()
  c4?.resize()
}
</script>

<style lang="scss" scoped>
.traffic-dashboard {
  background: #f6f8f7;
  padding: 16px;
  box-sizing: border-box;
  min-height: 100vh;
  font-family: "Microsoft YaHei", sans-serif;
}

/* 顶部指标卡片 */
.top-cards {
  display: flex;
  padding: 16px 20px;
  background: #fff;
  min-height: 124px;
  border-radius: 8px;
  gap: 24px;
  margin-bottom: 18px;

  .card {
    display: flex;
    align-items: center;
    padding-left: 50px;
    flex: 1;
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

/* 中部布局 */
.middle-section {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 16px;
}

.panel {
  background: #fff;
  border-radius: 8px;
  padding: 16px 20px;
  min-height: 338px;
}

.panel-title {
  font-size: 18px;
  color: #333333;
  display: flex;
  align-items: center;
  font-weight: bold;
  margin-bottom: 12px;

  .gre {
    width: 4px;
    height: 16px;
    background: #05be84;
    margin-right: 5px;
  }
}

.road-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(2, 1fr);

  .road-g-l {
    padding: 16px;
    //width: 378px;
    min-height: 260px;
    background: #fdfdfd;
    border: 1px solid #eeeeee;
    border-radius: 5px;

    .road-g-l-tit {
      color: #484848;
      font-size: 16px;
      display: flex;
      align-items: center;
      margin-bottom: 16px;

      .lw-num {
        color: #3d3d3d;
        font-size: 20px;
        margin-left: 12px;
      }
    }

    .road-g-l-box {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;

      .road-g-l-item {
        display: flex;
        align-items: center;
        height: 89px;
        background: #d8fcf7;
        border-radius: 8px;
        padding-left: 35px;

        .road-g-l-i-l {
          width: 29px;
          height: 29px;
          margin-right: 12px;

          img {
            width: 100%;
            height: 100%;
          }
        }

        .road-g-l-i-r {
          text-align: center;

          .road-g-l-i-r-1 {
            color: #3d3d3d;
            font-size: 18px;
            font-weight: bold;
          }

          .road-g-l-i-r-2 {
            color: #484848;
            font-size: 14px;
          }
        }
      }

      .r-item {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0;
        height: 92px;
      }
    }
  }


}


.chart {
  width: 100%;
  height: 290px;
}

/* 底部布局 */
.bottom-section {
  display: grid;
  grid-template-columns: 1fr 0.8fr 3fr;
  gap: 12px;
  min-height: 336px;

}

.event-summary {
  height: 258px;
  background: #fdfdfd;
  border: 1px solid #eeeeee;
  border-radius: 5px;
  padding: 17px 14px;

  .total {
    height: 61px;
    background: #fff4ea;
    border-radius: 5px;
    margin-bottom: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .du-box {
    //width: 206px;
    height: 152px;
    background: #fdfdfd;
    border-radius: 5px;
    padding: 24px 20px;

    .du-item {
      display: flex;
      align-items: center;
      margin-bottom: 25px;

      .du-i-l {
        color: #05be84;
        font-size: 14px;
        margin-right: 30px;
      }

      .du-i-r {
        color: #3d3d3d;
        font-size: 18px;
        font-weight: bold;
      }
    }
  }
}
</style>

