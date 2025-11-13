import * as echarts from 'echarts/core';

// 引入图表类型
import {
    BarChart,
    PictorialBarChart,
    LineChart,
    PieChart
} from 'echarts/charts';
import {GeoComponent} from 'echarts/components';

// 引入组件
import {
    GridComponent,
    PolarComponent,
    TooltipComponent,
    LegendComponent,
    TitleComponent
} from 'echarts/components';

// 渲染器
import {CanvasRenderer} from 'echarts/renderers';
import 'echarts-gl';
// 注册必须的组件和图表
echarts.use([
    BarChart,
    PictorialBarChart,
    GridComponent,
    PolarComponent,
    TooltipComponent,
    LegendComponent,
    CanvasRenderer,
    LineChart,
    GeoComponent,
    PieChart,
    TitleComponent
]);

export default echarts;
