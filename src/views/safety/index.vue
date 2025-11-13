<!--安全运行保障模块首页大屏-->
<template>
  <div id="container"></div>
  <div class="left">
    <div class="left-one">
      <div class="left-tit">
        <div class="lf-tit-l"></div>
        <div class="lf-tit-r">公路资产</div>
      </div>
      <div v-for="(item,index) in one" :key="index" class="left-content">
        <div class="left-content-l">
          <div class="lf-l-img"><img :src="item.img" alt=""></div>
          <div class="lf-l-name">{{ item.name }}</div>
          <div class="lf-l-num">{{ item.num }}</div>
        </div>
        <div class="left-content-r">
          <el-switch v-model="item.open"/>
        </div>
      </div>
    </div>
    <div class="left-one mt12 tg">
      <div class="left-tit">
        <div class="lf-tit-l"></div>
        <div class="lf-tit-r">人员车辆</div>
      </div>
      <div v-for="(item,index) in two" :key="index" class="left-content">
        <div class="left-content-l">
          <div class="lf-l-img"><img :src="item.img" alt=""></div>
          <div class="lf-l-name">{{ item.name }}</div>
          <div class="lf-l-num">{{ item.num }}</div>
        </div>
        <div class="left-content-r">
          <el-switch v-model="item.open"/>
        </div>
      </div>
    </div>
    <div class="left-one mt12 thg">
      <div class="left-tit">
        <div class="lf-tit-l"></div>
        <div class="lf-tit-r">风险点</div>
      </div>
      <div v-for="(item,index) in three" :key="index" class="left-content">
        <div class="left-content-l">
          <div class="lf-l-img"><img :src="item.img" alt=""></div>
          <div class="lf-l-name">{{ item.name }}</div>
          <div class="lf-l-num">{{ item.num }}</div>
        </div>
        <div class="left-content-r">
          <el-switch v-model="item.open"/>
        </div>
      </div>
    </div>
    <div class="left-one mt12 th2g">
      <div class="left-tit">
        <div class="lf-tit-l"></div>
        <div class="lf-tit-r">巡查养护</div>
      </div>
      <div class="left-content" style="justify-content: space-around">
        <div class="xcyh-box" style="background: #d5e6ff;">
          <div class="xcyh-b-t">
            <div class="xcyh-b-t-l">328</div>
            <div class="xcyh-b-t-r">50%</div>
          </div>
          <div class="xcyh-b-b">巡查次数</div>
        </div>
        <div class="xcyh-box" style="background: #ffe8e0;">
          <div class="xcyh-b-t">
            <div class="xcyh-b-t-l">328</div>
            <div class="xcyh-b-t-r">50%</div>
          </div>
          <div class="xcyh-b-b">巡查次数</div>
        </div>
      </div>
    </div>

  </div>
  <div class="bottom-center">
    <div class="left-tit">
      <div class="lf-tit-l"></div>
      <div class="lf-tit-r">车辆报警列表</div>
    </div>
    <div style="background-color: #f5f7fa;height: 190px;overflow: auto">
      <el-table
          :data="alarmList"
          :header-cell-style="{ background: '#eef2f7', color: '#333', fontWeight: 'bold' }"
          border
          style="width: 100%; font-size: 14px;"
      >
        <el-table-column align="center" label="车牌号" prop="plateNumber" width="90"/>
        <el-table-column align="center" label="车牌颜色" prop="plateColor" width="90"/>
        <el-table-column align="center" label="报警类型" prop="alarmType" width="90"/>
        <el-table-column align="center" label="报警时间" prop="alarmTime"/>
      </el-table>
    </div>
  </div>
  <div class="bottom-center l2">
    <div class="left-tit">
      <div class="lf-tit-l"></div>
      <div class="lf-tit-r">养护人员上报</div>
    </div>
    <div style="background-color: #f5f7fa;height: 190px;overflow: auto">
      <el-table
          :data="alarmList2"
          :header-cell-style="{ background: '#eef2f7', color: '#333', fontWeight: 'bold' }"
          border
          style="width: 100%; font-size: 14px;"
      >
        <el-table-column align="center" label="人员" prop="plateNumber" width="90"/>
        <el-table-column align="center" label="事件类别" prop="plateColor" width="90"/>
        <el-table-column align="center" label="位置" prop="alarmType" width="190"/>
        <el-table-column align="center" label="时间" prop="alarmTime" width="170"/>
      </el-table>
    </div>
  </div>
</template>
<script setup>
import {onBeforeUnmount, onMounted, onUnmounted, ref} from "vue";
import {useAMap} from '@/utils/useAMap'
import roal1 from '@/assets/safety/sd.png'
import roal2 from '@/assets/safety/xd.png'
import roal3 from '@/assets/safety/xiangd.png'
import roal4 from '@/assets/safety/ql.png'
import ry from '@/assets/safety/car_ruwang.png'
import cl from '@/assets/safety/map_car.png'
import fxd from '@/assets/safety/map_team.png'

let map = null;
const one = ref([
  {
    img: roal1,
    name: '省道',
    num: '1111',
    open: true,
  },
  {
    img: roal2,
    name: '县道',
    num: '1251',
    open: true,
  },
  {
    img: roal3,
    name: '乡道',
    num: '1651',
    open: true,
  },
  {
    img: roal4,
    name: '桥梁',
    num: '11',
    open: true,
  }
])
const two = ref([
  {
    img: ry,
    name: '养护人员',
    num: '33',
    open: true,
  },
  {
    img: cl,
    name: '养护车辆',
    num: '33',
    open: true,
  }
])
const three = ref([
  {
    img: fxd,
    name: '风险点',
    num: '33',
    open: true,
  }
])
// 模拟报警数据
const alarmList = ref([
  {plateNumber: '陕A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'},
  {plateNumber: '陕A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'},
  {plateNumber: '陕A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'},
  {plateNumber: '陕A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'},
  // {plateNumber: '晋A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'},
  // {plateNumber: '晋A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'},
  // {plateNumber: '晋A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'}
])
const alarmList2 = ref([
  {plateNumber: '张三', plateColor: '垃圾堆放', alarmType: '陕西省西安市摩尔中心C座', alarmTime: '2022-08-25 10:25:26'},
  {plateNumber: '李四', plateColor: '垃圾堆放', alarmType: '陕西省西安市摩尔中心C座', alarmTime: '2022-08-25 10:25:26'},
  {plateNumber: '王五', plateColor: '垃圾堆放', alarmType: '陕西省西安市摩尔中心C座', alarmTime: '2022-08-25 10:25:26'},
  {plateNumber: '赵四', plateColor: '垃圾堆放', alarmType: '陕西省西安市摩尔中心C座', alarmTime: '2022-08-25 10:25:26'},
  // {plateNumber: '晋A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'},
  // {plateNumber: '晋A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'},
  // {plateNumber: '晋A12537', plateColor: '蓝色', alarmType: '超速', alarmTime: '2022-08-25 10:25:26'}
])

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

    // 获取多边形数据并添加到地图上
    const polygonsData = await fetchPolygonData();
    addPolygonsToMap(map, polygonsData);
  } catch (err) {
    console.error('地图加载失败', err)
  }
})
onBeforeUnmount(() => {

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

.left {
  position: fixed;
  top: 140px;
  left: 16px;

  .left-one {
    min-width: 312px;
    min-height: 230px;
    background: #ffffff;
    border-radius: 8px;
    padding: 14px 12px;

    .left-tit {
      display: flex;
      align-items: center;
      margin-bottom: 18px;

      .lf-tit-l {
        width: 4px;
        height: 14px;
        background: #05be84;
        margin-right: 5px;
      }

      .lf-tit-r {
        color: #090909;
        font-size: 16px;
        font-weight: bold;
      }
    }

    .left-content {
      display: flex;
      align-items: center;
      margin-bottom: 12px;

      .xcyh-box {
        width: 40%;
        min-height: 82px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        border-radius: 5px;

        .xcyh-b-t {
          display: flex;
          align-items: center;
          justify-content: center;

          .xcyh-b-t-l {
            color: #090909;
            font-size: 24px;
            font-weight: bold;
            margin-right: 6px;
          }

          .xcyh-b-t-r {
            color: #141414;
            font-size: 18px;
            margin-top: 3px;
          }
        }

        .xcyh-b-b {
          color: #090909;
          font-size: 16px;
        }
      }

      .left-content-l {
        display: flex;
        align-items: center;
        flex: 1;

        .lf-l-img {
          width: 36px;
          height: 36px;
          margin-right: 10px;

          img {
            width: 100%;
            height: 100%;
          }
        }

        .lf-l-name {
          font-weight: bold;
          color: #090909;
          font-size: 14px;
          margin-right: 55px;
        }

        .lf-l-num {
          color: #399bfd;
          font-size: 25px;
          font-weight: bold;
        }
      }

    }
  }

  .mt12 {
    margin-top: 12px;
  }

  .tg {
    min-height: 154px;
  }

  .thg {
    min-height: 86px;
  }

  .th2g {
    min-height: 151px;
  }
}

.bottom-center {
  position: fixed;
  bottom: 115px;
  left: 370px;
  width: 580px;
  height: 238px;
  background: #ffffff;
  border-radius: 8px;
  padding: 14px 12px;

  .left-tit {
    display: flex;
    align-items: center;
    margin-bottom: 18px;

    .lf-tit-l {
      width: 4px;
      height: 14px;
      background: #05be84;
      margin-right: 5px;
    }

    .lf-tit-r {
      color: #090909;
      font-size: 16px;
      font-weight: bold;
    }
  }
}

.l2 {
  left: 1000px;
  width: 610px;

}
</style>
