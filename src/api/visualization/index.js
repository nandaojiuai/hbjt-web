//大屏接口
import request from '@/utils/request'
//设置默认时间 默认一个月
const getStartAndEnd = () => {
  const end = new Date(); // 结束时间为当前时间
  end.setHours(23, 59, 59, 999); // 设置为当天的最后一秒

  const start = new Date();
  start.setMonth(start.getMonth() - 1); // 开始时间为一个月前
  start.setHours(0, 0, 0, 0); // 设置为当天的第一秒

  return {
    start: formatDateTime(start),
    end: formatDateTime(end)
  };
}


// 格式化日期
const formatDateTime = (date) => {
  const y = date.getFullYear();
  let m = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero based
  let d = String(date.getDate()).padStart(2, '0');
  let h = String(date.getHours()).padStart(2, '0');
  let min = String(date.getMinutes()).padStart(2, '0');
  let s = String(date.getSeconds()).padStart(2, '0');

  return `${y}-${m}-${d} ${h}:${min}:${s}`;
}

//左上和右上的数据
export function getAccNums(start = '', end = '', deptId = '', accLevel = '', damage = '') {
  if (!start || !end) {
    const defaultRange = getStartAndEnd();
    start = defaultRange.start;
    end = defaultRange.end;
  }

  return request({
    url: `/report/accNums?start=${start}&end=${end}&deptId=${deptId}&accLevel=${accLevel}&damage=${damage}`,
    method: 'get',
  })
}

//左中数据
export function getVehicleType(start = '', end = '', deptId = '', accLevel = '', damage = '', extendParam) {
  if (!start || !end) {
    const defaultRange = getStartAndEnd();
    start = defaultRange.start;
    end = defaultRange.end;
  }
  return request({
    url: `/report/vehicleType?start=${start}&end=${end}&deptId=${deptId}&accLevel=${accLevel}&damage=${damage}&extendParam=${extendParam}`,
    method: 'get',
  })
}

//左下数据
export function getPitfallType(start = '', end = '', deptId = '', accLevel = '', damage = '') {
  if (!start || !end) {
    const defaultRange = getStartAndEnd();
    start = defaultRange.start;
    end = defaultRange.end;
  }
  return request({
    url: `/report/pitfallType?start=${start}&end=${end}&deptId=${deptId}&accLevel=${accLevel}&damage=${damage}`,
    method: 'get',
  })
}

//中下数据
export function getHourNums(start = '', end = '', deptId = '', accLevel = '', damage = '') {
  if (!start || !end) {
    const defaultRange = getStartAndEnd();
    start = defaultRange.start;
    end = defaultRange.end;
  }
  return request({
    url: `/report/hourNums?start=${start}&end=${end}&deptId=${deptId}&accLevel=${accLevel}&damage=${damage}`,
    method: 'get',
  })
}

//右下数据
export function getIllegalActNums(start = '', end = '', deptId = '', accLevel = '', damage = '', extendParam) {
  if (!start || !end) {
    const defaultRange = getStartAndEnd();
    start = defaultRange.start;
    end = defaultRange.end;
  }
  return request({
    url: `/report/illegalActNums?start=${start}&end=${end}&deptId=${deptId}&accLevel=${accLevel}&damage=${damage}&extendParam=${extendParam}`,
    method: 'get',
  })
}

//右中数据
export function getWarningResult(start = '', end = '', deptId = '', accLevel = '', damage = '', extendParam) {
  if (!start || !end) {
    const defaultRange = getStartAndEnd();
    start = defaultRange.start;
    end = defaultRange.end;
  }
  return request({
    url: `/report/warningResult?start=${start}&end=${end}&deptId=${deptId}&accLevel=${accLevel}&damage=${damage}&extendParam=${extendParam}`,
    method: 'get',
  })
}

//根据部门id查询大屏弹窗
export function getIdItem(start = '', end = '', deptId = '338374811', accLevel = '', damage = '') {
  if (!start || !end) {
    const defaultRange = getStartAndEnd();
    start = defaultRange.start;
    end = defaultRange.end;
  }
  return request({
    url: `/report/statisticsByDept?start=${start}&end=${end}&deptId=${deptId}&accLevel=${accLevel}&damage=${damage}`,
    method: 'get',
  })
}
