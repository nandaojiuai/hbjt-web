<template>
  <div class="dashboard">
    <div class="right" v-if="talkList.length > 0">
      <div class="talkContent">
        <div class="talkShow">
          <div
              v-for="(item, index) in talkList"
              :key="index"
              :class="['message-container', item.person === 'mechanical' ? 'mechanicalTalk' : 'mineTalk']"
          >
            <img
                src="@/assets/images/bot.svg"
                alt=""
                style="width: 32px; height: 32px; margin: 10px;border-radius: 5px"
                v-if="item.person == 'mechanical'"
            />
            <span
                :class="[item.person == 'mechanical' ? 'mechanicalTalk' : 'mineTalk']"
                :style="{
                display: 'inline-block',
                background: 'white',
                borderRadius: '10px',
                wordBreak: 'break-all',
                padding: item.person === 'mechanical' ? '8px 16px' : '8px 16px',
              }"
                v-html="item.say"
            >
            </span>
          </div>
          <div class="tmp-ipts">
            <div style="width: 100%">
              <el-input type="textarea" class="nr-ipt" v-model="contentVal" style="width: 100%;"
                        placeholder="请输入内容"/>
              <div class="tmp-ipt-right">
                <el-icon size="20" style="margin-right: 5px;cursor: pointer">
                  <Paperclip/>
                </el-icon>
                <el-icon size="20" style="cursor: pointer" @click="getQuestion">
                  <Position/>
                </el-icon>
              </div>
            </div>
          </div>
          <div class="btm-jgs">
            内容由 AI 生成，请仔细甄别
          </div>
          <div style="height: 100px"></div>
        </div>

      </div>

    </div>
    <div class="tmp" v-if="talkList.length === 0">
      <div class="tmp-tit">
        Hi,我是智能小助手
        <div class="tmp-tti-two">
          我可以回答各类问题，您想知道什么?
          <div class="tmp-ipt">
            <el-input type="textarea" class="nr-ipt" v-model="contentVal" placeholder="请输入内容"/>
            <div class="tmp-ipt-right">
              <el-icon size="20" style="margin-right: 5px;cursor: pointer">
                <Paperclip/>
              </el-icon>
              <el-icon size="20" style="cursor: pointer" @click="getQuestion">
                <Position/>
              </el-icon>
            </div>
          </div>
          <div class="btm-jg">
            内容由 AI 生成，请仔细甄别
          </div>
        </div>

      </div>
    </div>


  </div>
</template>
<script lang="ts" setup>
import {ref, onUpdated, nextTick} from 'vue';
import {Paperclip, Position} from "@element-plus/icons-vue";
// 定义响应式数据
const talkList = ref([])
const three = `<h2 style="color: #2c3e50;">包头市明日交通事故高风险区域预测</h2>
<h3 style="color: #2c3e50;">高风险路段Top3</h3>
<table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
<tbody>
<tr>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">路段</th>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">风险等级</th>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">预测依据</th>
</tr>
<tr style="background-color: #f9f9f9;">
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">团结大街党建主题公园周边路段</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; color: #e74c3c; font-weight: bold;">★★★★★</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">历史事故编码220085（变更车道未让行）、无信号灯控制、车流量大</td>
</tr>
<tr>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">昆都仑区鞍山道街道路口</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; color: #e74c3c; font-weight: bold;">★★★★☆</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">历史事故编码220085（四岔路口侧面碰撞）、早晚高峰抢行现象突出</td>
</tr>
<tr style="background-color: #f9f9f9;">
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">卜尔汉图镇110国道普通路段</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; color: #e74c3c; font-weight: bold;">★★★★☆</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">历史事故编码220086（醉酒驾驶单方撞固定物）、夜间无照明且货车通行频繁</td>
</tr>
</tbody>
</table>
<h3 style="color: #2c3e50;">高风险时段</h3>
<ul style="margin: 0 0 15px 0;">
<li style="margin: 8px 0;"><strong>早高峰（07:30-09:00）</strong>：学校、商圈周边路口易发抢行、未让行事故</li>
<li style="margin: 8px 0;"><strong>午间（10:00-12:00）</strong>：党建主题公园周边变道频繁，操作不当风险上升</li>
<li style="margin: 8px 0;"><strong>晚高峰（17:00-19:00）</strong>：110国道货车流量增加，疲劳驾驶与超车碰撞风险叠加</li>
</ul>
<h3 style="color: #2c3e50;">隐患路段防控建议</h3>
<table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
<tbody>
<tr>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">路段</th>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">隐患类型</th>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">防控措施</th>
</tr>
<tr style="background-color: #f9f9f9;">
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">党建主题公园路口</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">无信号灯控制</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">增派临时交通指挥，增设移动式信号灯</td>
</tr>
<tr>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">110国道卜尔汉图镇段</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">夜间无照明+酒驾高发</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">加强夜间巡逻，设置酒驾抽查点</td>
</tr>
<tr style="background-color: #f9f9f9;">
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">鞍山道四岔路口</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">非机动车违规穿行</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">加装隔离护栏，早晚高峰部署志愿者引导</td>
</tr>
</tbody>
</table>
<h3 style="color: #2c3e50;">综合预测结论</h3>
<p style="margin: 15px 0;"><span style="background-color: #fffde7; padding: 2px 4px; border-radius: 3px;">明日最高风险区域</span>：<strong>团结大街党建主题公园至鞍山道街道一带</strong>，尤其在 <strong>10:00-12:00</strong> 及 <strong>17:00-19:00</strong> 时段，叠加阴雨天气（如有）时，事故概率将显著上升。</p>
<h3 style="color: #2c3e50;">行动建议</h3>
<ol style="margin: 15px 0;">
<li style="margin: 8px 0;"><strong>交管部门</strong>：在预测高风险时段对上述路段实施流量疏导，严查变道未让行、酒驾行为。</li>
<li style="margin: 8px 0;"><strong>驾驶员</strong>：避开高峰时段通行，途经无信号灯路口时主动减速观察。</li>
<li style="margin: 8px 0;"><strong>公众提示</strong>：通过广播、导航APP推送实时风险路段预警。</li>
</ol>
<div style="font-style: italic; color: #7f8c8d; margin-top: 10px;">注：实际风险需结合当日实时天气、交通流量及突发事件调整。</div>
</div>`;

const contentVal = ref(''); // 输入框内容
const one = `<h2 style="color: #2c3e50;">交通事故多发路段Top10</h2>
<table style="width: 100%; border-collapse: collapse; margin: 15px 0px;">
<tbody>
<tr style="height: 20.5938px;">
<th style="border: 1px solid #dddddd; padding: 8px 12px; background-color: #f2f2f2; font-weight: bold; width: 7.08723%; height: 20.5938px; text-align: center;">排名</th>
<th style="border: 1px solid #dddddd; padding: 8px 12px; background-color: #f2f2f2; font-weight: bold; width: 29.2835%; height: 20.5938px; text-align: center;">路段</th>
<th style="border: 1px solid #dddddd; padding: 8px 12px; background-color: #f2f2f2; font-weight: bold; width: 12.9333%; height: 20.5938px; text-align: center;">事故次数</th>
<th style="border: 1px solid #dddddd; padding: 8px 12px; background-color: #f2f2f2; font-weight: bold; width: 28.4998%; height: 20.5938px; text-align: center;"><strong>典型隐患</strong></th>
<th style="border: 1px solid #dddddd; padding: 8px 12px; background-color: #f2f2f2; font-weight: bold; width: 22.1963%; height: 20.5938px; text-align: center;"><strong>涉及区域</strong></th>
</tr>
<tr style="background-color: #f9f9f9; height: 47.5938px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 47.5938px;">1</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 47.5938px;">
<p style="text-align: left;">钢铁大街</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 47.5938px;">27次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 47.5938px;">缺乏交通设施、道路设计不合理、恶劣天气（雨、雪）</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 47.5938px;">昆都仑区、青山区</td>
</tr>
<tr style="height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">2</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>建设路</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">23次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">未交工道路、施工中、路面破损、标志标线缺失。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">九原区、青山区、高新区。</td>
</tr>
<tr style="background-color: #f9f9f9; height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">3</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>文化路</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">21次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">交通管理设施不合理、照明不足、雨雪天气。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">青山区、昆都仑区。</td>
</tr>
<tr style="height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">4</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>民族西路</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">19次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">视线遮挡、急弯陡坡、沙尘天气。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">昆都仑区、青山区。</td>
</tr>
<tr style="background-color: #f9f9f9; height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">5</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>黄河大街</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">18次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">积水积冰、交通设施设置不当、施工路段。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">九原区、昆都仑区。</td>
</tr>
<tr style="height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">6</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>哈达道</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">16次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">雾霾天气、路面不平整、照明不足。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">青山区、东河区。</td>
</tr>
<tr style="background-color: #f9f9f9; height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">7</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>友谊大街</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">15次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">横风沙尘、标志标线缺失、多雾路段。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">昆都仑区、九原区。</td>
</tr>
<tr style="height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">8</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>富强路</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">14次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">施工路段、道路设计不合理、雨雪天气。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">青山区、昆都仑区。</td>
</tr>
<tr style="background-color: #f9f9f9; height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">9</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>白云鄂博路</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">13次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">视线遮挡、路面破损、恶劣天气。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">昆都仑区、青山区。</td>
</tr>
<tr style="height: 55.6719px;">
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 7.08723%; height: 55.6719px;">10</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; width: 29.2835%; height: 55.6719px;">
<p>青山路</p>
</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 12.9333%; height: 55.6719px;">12次</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 28.4998%; height: 55.6719px;">未交工道路、交通设施不足、沙尘天气。</td>
<td style="border: 1px solid #dddddd; padding: 8px 12px; text-align: left; width: 22.1963%; height: 55.6719px;">青山区、东河区。</td>
</tr>
</tbody>
</table>
<div style="font-style: italic; color: #7f8c8d; margin-top: 10px;">注：数据统计基于历史事故记录，实际风险可能因道路改造、交通管理措施变化而有所不同。</div>
</div>
`
const two = `<h2 style="color: #2c3e50;">事故高发时段分析</h2>
<table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
<tbody>
<tr>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">时间段</th>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">事故次数</th>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">占比</th>
<th style="border: 1px solid #ddd; padding: 8px 12px; text-align: left; background-color: #f2f2f2; font-weight: bold;">主要事故类型</th>
</tr>
<tr style="background-color: #f9f9f9;">
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">10:00-12:00</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">62次</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">20.7%</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">车车碰撞、变道未让行、倒车事故</td>
</tr>
<tr>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">14:00-16:00</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">58次</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">19.3%</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">超车碰撞、侧面碰撞、操作不当</td>
</tr>
<tr style="background-color: #f9f9f9;">
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">08:00-10:00</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">54次</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">18.0%</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">追尾、路口冲突、未各行其道</td>
</tr>
<tr>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">16:00-18:00</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">48次</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">16.0%</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">疲劳驾驶、刮擦行人、单方撞固定物</td>
</tr>
<tr style="background-color: #f9f9f9;">
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">18:00-20:00</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">35次</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">11.7%</td>
<td style="border: 1px solid #ddd; padding: 8px 12px; text-align: left;">夜间视线不良、酒驾、非机动车事故</td>
</tr>
</tbody>
</table>
<h3 style="color: #2c3e50;">时段特征分析</h3>
<ul style="margin: 0 0 15px 0;">
<li style="margin: 8px 0;"><strong>上午高峰（08:00-12:00）</strong>：占比38.7%，通勤车流量大，路口抢行、变道频繁，驾驶员注意力分散。</li>
<li style="margin: 8px 0;"><strong>午后时段（14:00-16:00）</strong>：占比19.3%，午后疲劳驾驶增多，超车、转弯操作失误率高。</li>
<li style="margin: 8px 0;"><strong>傍晚至夜间（16:00-20:00）</strong>：占比27.7%，晚高峰叠加夜间能见度下降，酒驾、疲劳驾驶风险上升。</li>
</ul>
</div>
`
const four = `好的，我需要根据用户提供的内蒙古交通事故历史数据，推测明天包头市哪里最可能发生交通事故。首先，我需要回顾附件中的数据，找出包头市过去事故的高发路段、时间和原因。然后，结合这些历史规律，考虑时间、天气、交通流量等因素，预测明天的潜在风险区域。

首先，分析包头市在历史数据中的事故分布。根据之前的回复，包头市的事故多发路段包括团结大街党建主题公园附近、昆都仑区鞍山道街道等。这些路段因为变更车道未让行、操作不当等原因导致事故频发。特别是无信号灯控制的路段，事故率较高。

其次，时间因素。历史数据显示，上午10点到12点、下午2点到4点是事故高发时段，可能与交通流量大、驾驶员疲劳有关。如果明天是工作日，早晚高峰时段（如早上8点到9点，下午5点到7点）也需要重点关注。

天气情况也是重要因素。如果明天有雨、雪或沙尘天气，能见度低和路面湿滑会增加事故风险。例如，附件中提到雨天事故概率增加30%。因此，如果天气预报显示明天有恶劣天气，需要特别关注易积水或能见度低的路段。

另外，考虑节假日或特殊事件。如果明天是节假日，交通流量可能增加，尤其是商业区或景点周边道路。例如，包头市的商圈周边可能因为行人多、车辆抢行而增加事故风险。

还需要注意历史数据中提到的隐患路段，如未设置信号灯或标志模糊的路段。例如，附件中提到的公路无控制路段（如团结大街党建主题公园附近）事故多发，这些地方明天依然可能成为高风险区域。

最后，结合实时交通数据。如果有实时交通流量信息，可以进一步优化预测。例如，如果某路段近期在进行施工，可能导致车道变窄或改道，增加事故风险。

总结以上因素，推测明天包头市最可能发生交通事故的区域可能是历史高发路段，如团结大街党建主题公园附近、昆都仑区鞍山道街道，尤其是在上午和下午的高峰时段，如果叠加恶劣天气，风险会更高。此外，无信号灯控制的公路路段和商业区周边也需要重点关注。`
// 更新时滚动到底部
onUpdated(() => {
  nextTick(() => {
    scrollToBottom();
  });
});

// 滚动到底部的函数
function scrollToBottom() {
  nextTick(() => {
    let box = document.querySelector('.talkShow');
    if (box) {
      box.scrollTop = box.scrollHeight;
    }
  });
}

// 获取用户问题并发送
function getQuestion() {
  console.log(contentVal.value, '这是what');
  if (contentVal.value === '') {
    alert('请输入内容');
    return;
  }
  // 推送用户问题
  talkList.value.push({id: Date.now(), person: 'admin', say: contentVal.value});
  // 清空输入框
  const aiMessage = {
    id: Date.now(),
    person: 'mechanical',
    say: '', // 初始为空
  };
  talkList.value.push(aiMessage);
  if (contentVal.value.includes('路段')) {
    simulateTypewriterEffect(talkList.value[talkList.value.length - 1], one);
  } else if (contentVal.value.includes('时段')) {
    simulateTypewriterEffect(talkList.value[talkList.value.length - 1], two);
  } else if (contentVal.value.includes('预测')) {
    simulateTypewriterEffect(talkList.value[talkList.value.length - 1], three);
  } else {
    simulateTypewriterEffect(talkList.value[talkList.value.length - 1], four);
  }
  contentVal.value = '';


}

// 模拟打字机效果
async function simulateTypewriterEffect(message, fullHTML) {
  let i = 0;
  let current = '';

  while (i < fullHTML.length) {
    current += fullHTML[i];
    i++;

    // 拼接 + 光标
    message.say = current + '<span class="cursor">|</span>';
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 0));
  }

  // 最后赋值完整 HTML（无光标）
  message.say = fullHTML;
}


</script>
<style lang="scss" scoped>

.dashboard {
  display: flex;
  height: calc(100vh - 85px);
  overflow: auto;
  background: #ffffff;
}

.right {
  background: #f3f5fb;
  flex: 1;
}

.title-logo {
  margin-left: 29px;

  .tit-logo-one {
    font-weight: 700;
    font-size: 20px;
    background: linear-gradient(90deg, #01a6ff 0%, #016aff 100%);
    background-clip: text;
    -webkit-background-clip: text; /* 为了兼容 Safari */
    color: transparent;
  }
}

.btm-txt {
  font-size: 12px;
  color: #b6b9c2;
  text-align: center;
  margin-top: 8px;
}

.talkContent {
  margin: 50px auto 0;
  font-size: 14px;
}

.talkShow {
  width: 940px;
  margin: 0 auto;
  height: calc(100vh - 200px);
  //margin: 10px auto 0;
  overflow-y: scroll;
}

.talkInput {
  margin: 10px auto 0;
  display: flex;
}

.talkShow::-webkit-scrollbar {
  display: none;
}

.mechanicalTalk {
  margin: 10px;
}

.message-container {
  display: flex;
  margin: 10px;
}

.message-container.mineTalk {
  justify-content: flex-end;
  padding: 8px 12px;
}

.message-container.mechanicalTalk {
  justify-content: flex-start;
}

.mineTalk span {
  display: inline-block;
  border-radius: 10px;
  background: #409eff;
  color: #343d52;
  padding: 5px 10px;
  word-break: break-all;
  text-align: left;
}

.tmp {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin: 0 auto;
  height: 120px;

  .tmp-tit {
    height: 60px;
    align-items: center;
    gap: 14px;
    margin-top: 25%;
    font-size: 24px;
    font-weight: 500;
    display: flex;
    width: 100%;
    flex-wrap: wrap;
    justify-content: center;
  }

  .tmp-tti-two {
    color: #404040;
    margin: 0 20px;
    font-size: 14px;
    height: 24px;
    width: 100%;
    text-align: center;
  }


  .btm-jg {
    margin-top: 15px;
  }
}

.cursor {
  display: inline-block;
  width: 1px;
  background-color: black;
  animation: blink 1s step-start infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.tmp-ipt {
  width: 652px;
  position: relative;
  padding: 10px;
  display: flex;
  background-color: #f3f4f6;
  box-shadow: 0 0 0 .5px #f3f4f6;
  border-radius: 24px;
  height: 92px;
  overflow: auto;
  margin: 20px auto 0;

  :deep(.el-textarea__inner) {
    overflow: auto;
    resize: none;
    color: rgb(64, 64, 64);
    caret-color: rgb(64, 64, 64);
    position: absolute;
    min-height: 32px;
    border: none !important;
    box-shadow: none;
    background: transparent;
  }

  .tmp-ipt-right {
    position: absolute;
    right: 20px;
    bottom: 0;
  }
}

.btm-jg {
  text-align: center;
}

.tmp-ipts {
  width: 890px;
  //margin: 0 auto;
  //position: relative;
  position: fixed;
  bottom: 40px;
  left: 56%;
  transform: translateX(-50%);
  padding: 10px;
  display: flex;
  background-color: #ffffff;
  box-shadow: 0 0 0 .5px #ffffff;
  border-radius: 24px;
  height: 92px;
  overflow: auto;
  justify-content: center;

  :deep(.el-textarea__inner) {
    overflow: auto;
    resize: none;
    color: rgb(64, 64, 64);
    caret-color: rgb(64, 64, 64);
    position: absolute;
    min-height: 32px;
    border: none !important;
    box-shadow: none;
    background: transparent;
  }

  .tmp-ipt-right {
    position: absolute;
    right: 20px;
    bottom: 0;
  }
}

.btm-jgs {
  position: fixed;
  justify-content: center;
  left: 56%;
  transform: translateX(-50%);
  bottom: 10px;
  text-align: center;
  color: #c0c0c0;
}
</style>
