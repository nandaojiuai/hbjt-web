//定义一些常量
const x_PI = (3.14159265358979324 * 3000.0) / 180.0
const pi = 3.1415926535897932384626
const a = 6378245.0
const ee = 0.00669342162296594323

/**
 * WGS84转GCj02
 * @param {number} lng 经度值
 * @param {number} lat 纬度值
 * @returns {{lng,lat}} 转换后的经纬度
 */
export function wgs2gcj(lng, lat) {
  lng *= 1
  lat *= 1
  if (outOfChina(lng, lat)) {
    return {lng, lat}
  } else {
    let dlat = transformLat(lng - 105.0, lat - 35.0)
    let dlng = transformLng(lng - 105.0, lat - 35.0)
    let radlat = (lat / 180.0) * pi
    let magic = Math.sin(radlat)
    magic = 1 - ee * magic * magic
    let sqrtmagic = Math.sqrt(magic)
    dlat = (dlat * 180.0) / (((a * (1 - ee)) / (magic * sqrtmagic)) * pi)
    dlng = (dlng * 180.0) / ((a / sqrtmagic) * Math.cos(radlat) * pi)
    let mglat = lat + dlat
    let mglng = lng + dlng
    return {
      lng: mglng,
      lat: mglat
    }
  }
}

/**
 * WGS84转GCj02
 * @param {number} lng 经度值
 * @param {number} lat 纬度值
 * @returns {{lng,lat}} 转换后的经纬度
 */
export function wgs2bd(lng, lat) {
  let {lng: mglng, lat: mglat} = wgs2gcj(lng, lat)
  return gcj2bd(mglng, mglat)
}

/**
 * WGS84坐标转GCJ02坐标
 * @param {number} lng 经度值
 * @param {number} lat 纬度值
 * @returns {{lng,lat}} 转换后的经纬度
 */
export function gcj2wgs(lng, lat) {
  // let pi = Math.PI,
  // 	a = 6378245.0,
  // 	ee = 0.00669342162296594323,
  // 	x_pi = pi * 3000 / 180;
  if (outOfChina(lng, lat)) {
    return {lng, lat}
  } else {
    let dlat = transformLat(lng - 105.0, lat - 35.0)
    let dlng = transformLng(lng - 105.0, lat - 35.0)
    let radlat = (lat / 180.0) * pi
    let magic = Math.sin(radlat)

    magic = 1 - ee * magic * magic
    let sqrtmagic = Math.sqrt(magic)
    dlat = (dlat * 180.0) / (((a * (1 - ee)) / (magic * sqrtmagic)) * pi)
    dlng = (dlng * 180.0) / ((a / sqrtmagic) * Math.cos(radlat) * pi)
    let mglat = lat + dlat
    let mglng = lng + dlng
    return {
      lng: lng * 2 - mglng,
      lat: lat * 2 - mglat
    }
  }
}

/**
 * GCJ02坐标转百度BD09坐标
 * @param {number} lng 经度值
 * @param {number} lat 纬度值
 * @returns {{lng,lat}} 转换后的经纬度
 */
export function gcj2bd(lng = '108.894888', lat = '34.371744') {
  // console.log(lng, lat, '这事函数内容')
  // let pi = Math.PI,
  // 	a = 6378245.0,
  // 	ee = 0.00669342162296594323,
  // 	x_pi = pi * 3000 / 180;
  let coord = checkCoordinate(lng, lat),
      x = coord.lng,
      y = coord.lat,
      z = Math.sqrt(x * x + y * y) + 0.00002 * Math.sin(y * x_PI),
      theta = Math.atan2(y, x) + 0.000003 * Math.cos(x * x_PI)
  return {
    lng: z * Math.cos(theta) + 0.0065,
    lat: z * Math.sin(theta) + 0.006
  }
}

/**
 * 百度DB09坐标转GCJ02坐标
 * @param {number} lng 经度值
 * @param {number} lat 纬度值
 * @returns {{lng,lat}} 转换后的经纬度
 */
export function bd2gcj(lng, lat) {
  // let pi = Math.PI,
  // 	a = 6378245.0,
  // 	ee = 0.00669342162296594323,
  // 	x_pi = pi * 3000 / 180;
  let coord = checkCoordinate(lng, lat),
      x = coord.lng - 0.0065,
      y = coord.lat - 0.006,
      z = Math.sqrt(x * x + y * y) - 0.00002 * Math.sin(y * x_PI),
      theta = Math.atan2(y, x) - 0.000003 * Math.cos(x * x_PI)
  return {
    lng: z * Math.cos(theta),
    lat: z * Math.sin(theta)
  }
}

/**
 * 百度DB09坐标转GCJ02坐标
 * @param {number} lng 经度值
 * @param {number} lat 纬度值
 * @returns {{lng,lat}} 转换后的经纬度
 */
export function bd2wgs(lng, lat) {
  let {lng: mglng, lat: mglat} = bd2gcj(lng, lat)
  return gcj2wgs(mglng, mglat)
}

function outOfChina(lng, lat) {
  return lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271
}

function transformLat(x, y) {
  let pi = Math.PI,
      ret =
          -100.0 +
          2.0 * x +
          3.0 * y +
          0.2 * y * y +
          0.1 * x * y +
          0.2 * Math.sqrt(Math.abs(x))
  ret +=
      ((20.0 * Math.sin(6.0 * x * pi) + 20.0 * Math.sin(2.0 * x * pi)) * 2.0) /
      3.0
  ret +=
      ((20.0 * Math.sin(y * pi) + 40.0 * Math.sin((y / 3.0) * pi)) * 2.0) / 3.0
  ret +=
      ((160.0 * Math.sin((y / 12.0) * pi) + 320 * Math.sin((y * pi) / 30.0)) *
          2.0) /
      3.0
  return ret
}

function transformLng(x, y) {
  let pi = Math.PI,
      ret =
          300.0 +
          x +
          2.0 * y +
          0.1 * x * x +
          0.1 * x * y +
          0.1 * Math.sqrt(Math.abs(x))
  ret +=
      ((20.0 * Math.sin(6.0 * x * pi) + 20.0 * Math.sin(2.0 * x * pi)) * 2.0) /
      3.0
  ret +=
      ((20.0 * Math.sin(x * pi) + 40.0 * Math.sin((x / 3.0) * pi)) * 2.0) / 3.0
  ret +=
      ((150.0 * Math.sin((x / 12.0) * pi) + 300.0 * Math.sin((x / 30.0) * pi)) *
          2.0) /
      3.0
  return ret
}

function checkCoordinate(lng, lat) {
  if (arguments.length === 1 && lng instanceof Array) {
    lat = +lng[1]
    lng = +lng[0]
  } else {
    lng = +lng
    lat = +lat
  }
  if (isNaN(lng) || isNaN(lat)) {
    throw new Error('Invalid parameters')
  }
  return {
    lng: lng,
    lat: lat
  }
}

/**
 * 校验纬度是否符合规范
 */
export function checkLatitude(latitude) {
  let latreg = /^(\-|\+)?([0-8]?\d{1}\.\d{0,10}|90\.0{0,10}|[0-8]?\d{1}|90)$/
  if (!latreg.test(latitude)) {
    console.log('纬度整数部分为0-90,小数部分为0到10位!')
    return false
  } else {
    return true
  }
}

export function checkLongitude(longitude) {
  let longrg =
      /^(\-|\+)?(((\d|[1-9]\d|1[0-7]\d|0{1,3})\.\d{0,10})|(\d|[1-9]\d|1[0-7]\d|0{1,3})|180\.0{0,6}|180)$/
  if (!longrg.test(longitude)) {
    console.log('经度整数部分为0-180,小数部分为0到10位!')
    return false
  } else {
    return true
  }
}
