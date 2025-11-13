import AMapLoader from '@amap/amap-jsapi-loader';

// 全局只加载一次
let amapPromise = null;

export function initAMap() {
    if (amapPromise) return amapPromise; // 防止重复加载

    window._AMapSecurityConfig = {
        securityJsCode: '4c059877b55e46232302ecf5ac4b74c3',
    };

    amapPromise = AMapLoader.load({
        key: '1b8de85faea5b98c5e2aedb768e872dc',
        version: '2.0',
        plugins: [
            'AMap.Scale',
            'AMap.ToolBar',
            'AMap.ControlBar',
        ],
    });

    return amapPromise;
}

export const useAMap = () => {
    return initAMap();
};
