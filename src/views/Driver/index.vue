<!--驾培维修首页大屏-->
<template>
  <div class="jp-box">
    <div class="jp-tit-box">
      <div v-for="(item,index) in jpArr" :key="index" :style="{ backgroundColor: item.bcg }" class="jp-tit-item">
        <div class="jpt-l">
          <div class="jpt-l-t">{{ item.name }}</div>
          <div class="jpt-l-b">{{ item.num }}</div>
        </div>
        <div class="jpt-r">
          <img :src="item.img" alt="">
          <div v-if="item.name === '电子围栏数'" class="pfm">106.56 万平方米</div>
        </div>
      </div>
    </div>
  </div>
  <div class="jp-center-box">
    <div class="classification-container">
      <div class="header">
        <img alt="" src="@/assets/Driver/tit_icn.png">
        <span class="title">驾培企业分类</span>
      </div>

      <div class="classification-body">
        <div class="item">
          <div class="value">200</div>
          <div class="label">一类</div>
        </div>
        <div class="slider"></div>
        <div class="item">
          <div class="value">60</div>
          <div class="label">二类</div>
        </div>
        <div class="slider"></div>
        <div class="item">
          <div class="value">6</div>
          <div class="label">三类</div>
        </div>
      </div>
    </div>
    <div class="classification-container">
      <div class="header">
        <img alt="" src="@/assets/Driver/tit_icn.png">
        <span class="title">教练类型</span>
      </div>

      <div class="classification-body">
        <div class="item">
          <div class="value">200</div>
          <div class="label">理论教练</div>
        </div>
        <div class="slider"></div>
        <div class="item">
          <div class="value">60</div>
          <div class="label">实操教练</div>
        </div>
        <div class="slider"></div>
        <div class="item">
          <div class="value">6</div>
          <div class="label">三类</div>
        </div>
      </div>
    </div>
    <div class="classification-container" style="width: 653px;">
      <div class="header">
        <img alt="" src="@/assets/Driver/tit_icn.png">
        <span class="title">车辆分类</span>
      </div>

      <div class="classification-body s1">
        <div class="item s2" style="margin-right: 16px">
          <div class="value">200</div>
          <div class="label">燃油车</div>
        </div>
        <div class="item s2" style="margin-right: 16px">
          <div class="value">60</div>
          <div class="label">纯电车</div>
        </div>
        <div class="item s2">
          <div class="value">6</div>
          <div class="label">其他</div>
        </div>
      </div>
    </div>

  </div>
  <div class="btm-box">
    <div class="btm-one">
      <div class="card-header">
        <img alt="" src="@/assets/Driver/tit_icn.png">
        <span class="tj">学员统计</span>
        <span class="unit-text">单位: 人</span>
      </div>
      <div ref="studentBarChart" class="echart-container"></div>
    </div>
    <div class="btm-one o2">
      <div class="card-header">
        <img alt="" src="@/assets/Driver/tit_icn.png">
        <span class="tj">学驾类型统计(近3个月)</span>
        <span class="unit-text">单位: 人</span>
      </div>
      <div ref="licenseDriveBarChart" class="echart-container"></div>
    </div>
    <div class="btm-one o3">
      <div class="card-header">
        <img alt="" src="@/assets/Driver/tit_icn.png">
        <span class="tj">维修企业数</span>
      </div>
      <div ref="translationBarChart" class="echart-container"></div>
    </div>
  </div>


</template>
<script setup>
import {nextTick, onBeforeUnmount, onMounted, ref} from "vue";
import * as echarts from 'echarts';
import jp1Img from '@/assets/Driver/jp1.png';
import jp2Img from '@/assets/Driver/jp2.png';
import jp3Img from '@/assets/Driver/jp3.png';
import jp4Img from '@/assets/Driver/jp4.png';
import jp5Img from '@/assets/Driver/jp5.png';

const jpArr = ref([
  {
    name: '驾培企业',
    num: '266',
    img: jp1Img,
    pf: '',
    bcg: '#0788FF'
  },
  {
    name: '驾培车辆/辆',
    num: '26660',
    img: jp2Img,
    pf: '',
    bcg: '#4FCB74'
  },
  {
    name: '教练员/人',
    num: '266',
    img: jp3Img,
    pf: '',
    bcg: '#0788FF'
  },
  {
    name: '学员数/人',
    num: '26660',
    img: jp4Img,
    pf: '',
    bcg: '#37CBCB'
  },
  {
    name: '电子围栏数',
    num: '2650',
    img: jp5Img,
    pf: '105.4',
    bcg: '#FF9F47'
  }
])
//学员统计柱状图
const studentBarChart = ref(null);
let myChart = null; //  ECharts 实例

// 柱状图数据
const barData = [
  {month: '1月', count: 150},
  {month: '2月', count: 470},
  {month: '3月', count: 630},
  {month: '4月', count: 480},
  {month: '5月', count: 390},
  {month: '6月', count: 290},
  {month: '7月', count: 230},
  {month: '8月', count: 290},
  {month: '9月', count: 410},
  {month: '10月', count: 210},
  {month: '11月', count: 70},
  {month: '12月', count: 75},
];

const barXAxis = barData.map(item => item.month);
const barSeriesData = barData.map(item => item.count);

onMounted(() => {
  nextTick(() => {
    initStudentBarChart();
    initLicenseDriveChart();
    inittranslationChart();
  });
});

onBeforeUnmount(() => {
  if (myChart) {
    myChart.dispose(); // 组件销毁前销毁图表实例，防止内存泄漏
  }
});
//柱状图初始化
const initStudentBarChart = () => {
  if (!studentBarChart.value) return;

  myChart = echarts.init(studentBarChart.value);

  const option = {
    // 鼠标悬浮提示
    tooltip: {
      trigger: 'axis',
      axisPointer: {type: 'shadow'}
    },
    // 网格布局
    grid: {
      left: '0%',
      right: '1%',
      bottom: '0%',
      top: '8%',
      containLabel: true
    },
    // X轴
    xAxis: {
      type: 'category',
      data: barXAxis,
      axisLabel: {
        interval: 0, // X轴标签全部显示
        color: '#606266' // 标签颜色
      },
      axisLine: {
        show: false // 不显示X轴线
      },
      axisTick: {
        show: false // 不显示X轴刻度
      }
    },
    // Y轴
    yAxis: {
      type: 'value',
      name: '', // Y轴名称
      nameTextStyle: {
        color: '#909399'
      },
      splitLine: { // Y轴刻度线
        lineStyle: {
          type: 'dashed',
          color: '#ebeef5' // 浅灰色虚线
        }
      },
      axisLabel: {
        color: '#909399' // 标签颜色
      }
    },
    // 系列数据
    series: [
      {
        name: '学员数',
        type: 'bar',
        data: barSeriesData,
        barWidth: '60%', // 柱子宽度
        itemStyle: {
          // 柱子颜色和圆角
          borderRadius: [4, 4, 0, 0], // 顶部圆角
          color: new echarts.graphic.LinearGradient(
              0, 0, 0, 1,
              [
                {offset: 0, color: '#37CBCB'}, // 柱子顶部颜色 (图片中的颜色)
                {offset: 1, color: '#37CBCB'}  // 柱子底部颜色 (稍浅)
              ]
          )
        },
      }
    ]
  };

  myChart.setOption(option);
  // 窗口大小变化时自适应
  window.addEventListener('resize', () => {
    if (myChart) myChart.resize();
  });
};
//学驾饼图
const data = [
  {name: 'C1', value: 236, color: '#4FCB74'},
  {name: 'C2', value: 189, color: '#0788FF'},
  {name: 'A3', value: 56, color: '#FFD700'},
  {name: 'A2', value: 42, color: '#FF4D4D'},
  {name: 'B2', value: 38, color: '#9C27B0'},
  {name: 'B1', value: 29, color: '#00BFFF'}
];

const total = data.reduce((sum, item) => sum + item.value, 0);
const licenseDriveBarChart = ref(null);
let licenseDriveChart = null;
const initLicenseDriveChart = () => {
  if (!licenseDriveBarChart.value) return;

  licenseDriveChart = echarts.init(licenseDriveBarChart.value);
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        const {name, value} = params.data;
        const percent = total > 0 ? ((value / total) * 100).toFixed(2) : '0.00';

        return `<div style="background:#fff;color:#333;padding:8px;border-radius:4px;font-size:14px;">
          <span style="color:#007AFF;">类型 ${name}</span>
          <span style="margin-left:8px;">数量 ${value}</span>
          <span style="margin-left:8px;">${percent}%</span>
        </div>`;
      },
      backgroundColor: 'white',
      borderColor: '#ddd',
      borderWidth: 1,
      padding: [8, 12],
      textStyle: {color: '#333'},
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.1);'
    },

    legend: {
      top: '8%',
      left: 'center',
      data: data.map(item => item.name),
      textStyle: {
        color: '#666',
        fontSize: 14
      },
      itemWidth: 12,
      itemHeight: 12,
      itemGap: 16
    },

    series: [
      // 外圈 - 主要数据
      {
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['50%', '60%'],
        avoidLabelOverlap: false,
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        emphasis: {
          scale: true,
          label: {
            show: false
          }
        },
        data: data.map(item => ({
          name: item.name,
          value: item.value,
          itemStyle: {
            color: item.color
          }
        }))
      },

      // 内圈 - 背景/装饰
      {
        type: 'pie',
        radius: ['40%', '50%'],
        center: ['50%', '60%'],
        silent: true,
        label: {
          show: true,
          position: 'center',
          formatter: `{a|${total}}\n{b|总共}`,
          rich: {
            a: {
              fontSize: 24,
              fontWeight: 'bold',
              color: '#333'
            },
            b: {
              fontSize: 14,
              color: '#999',
              lineHeight: 24
            }
          }
        },
        labelLine: {
          show: false
        },
        itemStyle: {
          color: 'rgba(255,255,255,0.8)',
          borderColor: '#bad6ff',
          borderWidth: 2
        },
        data: [{value: 1, name: '总共'}]
      }
    ]
  };

  licenseDriveChart.setOption(option);
};
//维修企业树饼图
const translationBarChart = ref(null);
const tradata = [
  {name: '一类', value: 23, color: '#05be84'},
  {name: '二类', value: 52, color: '#ff9c04'},
  {name: '三类', value: 5, color: '#ffe897'}
];
const trtotal = tradata.reduce((sum, item) => sum + item.value, 0);
const inittranslationChart = () => {
  if (!translationBarChart.value) return;

  licenseDriveChart = echarts.init(translationBarChart.value);
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        const {name, value} = params.data;
        const percent = trtotal > 0 ? ((value / trtotal) * 100).toFixed(2) : '0.00';

        return `<div style="background:#fff;color:#333;padding:8px;border-radius:4px;font-size:14px;">
          <span style="color:#007AFF;">类型 ${name}</span>
          <span style="margin-left:8px;">数量 ${value}</span>
          <span style="margin-left:8px;">${percent}%</span>
        </div>`;
      },
      backgroundColor: 'white',
      borderColor: '#ddd',
      borderWidth: 1,
      padding: [8, 12],
      textStyle: {color: '#333'},
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.1);'
    },

    legend: {
      top: '8%',
      left: 'center',
      data: tradata.map(item => item.name),
      textStyle: {
        color: '#666',
        fontSize: 14
      },
      itemWidth: 12,
      itemHeight: 12,
      itemGap: 16
    },

    series: [
      // 外圈 - 主要数据
      {
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['50%', '60%'],
        avoidLabelOverlap: false,
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        emphasis: {
          scale: true,
          label: {
            show: false
          }
        },
        data: tradata.map(item => ({
          name: item.name,
          value: item.value,
          itemStyle: {
            color: item.color
          }
        }))
      },

      // 内圈 - 背景/装饰
      {
        type: 'pie',
        radius: ['40%', '50%'],
        center: ['50%', '60%'],
        silent: true,
        label: {
          show: true,
          position: 'center',
          formatter: `{a|${trtotal}}\n{b|总共}`,
          rich: {
            a: {
              fontSize: 24,
              fontWeight: 'bold',
              color: '#333'
            },
            b: {
              fontSize: 14,
              color: '#999',
              lineHeight: 24
            }
          }
        },
        labelLine: {
          show: false
        },
        itemStyle: {
          color: 'rgba(255,255,255,0.8)',
          borderColor: '#bad6ff',
          borderWidth: 2
        },
        data: [{value: 1, name: '总共'}]
      }
    ]
  };

  licenseDriveChart.setOption(option);
};
</script>
<style lang="scss">


.jp-box {
  padding: 16px;
}

.jp-tit-box {
  background: #fff;
  padding: 16px 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
  border-radius: 6px;

  .jp-tit-item {
    display: flex;
    justify-content: space-between;
    width: 312px;
    height: 128px;
    border-radius: 8px;
    padding-left: 27px;
  }

  .jpt-l {
    color: #ffffff;
    padding-top: 31px;

    .jpt-l-t {
      font-size: 18px;
      margin-bottom: 12px;
    }

    .jpt-l-b {
      font-size: 32px;
    }
  }

  .jpt-r {
    position: relative;

    img {
      height: 128px;
      width: 128px;
    }

    .pfm {
      width: 133px;
      height: 30px;
      background: #ff8719;
      border-radius: 5px;
      padding: 2px 8px;
      color: #ffffff;
      font-size: 18px;
      position: absolute;
      right: 7px;
      bottom: 31px;
    }
  }
}

.jp-center-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  margin-top: 16px;

  .classification-container {
    padding: 22px 24px;
    background: #ffffff;
    border-radius: 6px;
    margin-right: 16px;
    width: 491px;

    .header {
      display: flex;
      align-items: center;
      margin-bottom: 17px;

      img {
        width: 28px;
        height: 28px;
        margin-right: 5px;
      }

      .title {
        color: #404040;
        font-size: 16px;
      }
    }
  }

  .classification-body {
    width: 100%;
    height: 108px;
    background: #1a8fff;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: #ffffff;

    .item {
      width: 33.33%;

      .value {
        font-size: 32px;
      }

      .label {
        font-size: 16px;
      }
    }

    .slider {
      height: 76px;
      border: 1px dashed #dcdcdc;
    }
  }

  .s1 {
    background: #ffffff;
    width: 100%;
  }

  .s2 {
    height: 100%;
    background: #4FCB74;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;

    .value {
      width: 100%;
      height: 10px;
    }
  }

}

.btm-box {
  display: flex;
  height: 490px;
  padding: 0 12px;
  margin-top: 32px;

  .btm-one {
    background: #ffffff;
    padding: 12px 20px;
    width: 990px;
    border-radius: 6px;

    .card-header {
      height: 52px;
      display: flex;
      align-items: center;

      img {
        margin-right: 5px;
      }

      .tj {
        color: #333333;
        margin-right: 8px;
        display: inline-block;
      }

      .unit-text {
        color: #1C1F3793;
        font-size: 14px;
      }
    }

    .echart-container {
      height: 410px;
      width: 100%;
    }
  }

  .o2 {
    width: 370px;
    height: 465px;
    background: #ffffff;
    border-radius: 6px;
    margin-left: 16px;
    margin-right: 16px;
  }

  .o3 {
    width: 370px;
    height: 465px;
    background: #ffffff;
    border-radius: 6px;
  }

}

</style>



