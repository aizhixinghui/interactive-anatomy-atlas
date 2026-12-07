(function (global) {
  'use strict';

  /**
   * Neuroanatomical enrichment for all 28 structures on PLATE II (homo_sapiens.brain.svg).
   * Subdivisions:
   * - cortex: 大脑皮质与脑叶
   * - limbic: 边缘系统
   * - basal_ganglia: 基底核与纹状体
   * - diencephalon: 间脑与神经内分泌
   * - brainstem_cerebellum: 脑干与小脑
   * - meninges_ventricles: 脑室与脑膜
   */
  const BRAIN_NEURO_META = {
    UBERON_0000956: {
      brainRegion: 'cortex',
      brainRegionZh: '大脑皮质与脑叶',
      brainView: 'lateral',
      brainViewZh: '背外侧面 / 正中矢状面',
      brodmann: 'BA 1–47 (新皮质六层)',
      tracts: '皮质脊髓束 · 胼胝体联合纤维 · 上/下纵束 · 丘脑皮质放射',
      neurotransmitters: '谷氨酸 (锥体细胞 80%) · GABA (中间神经元 20%)'
    },
    UBERON_0001870: {
      brainRegion: 'cortex',
      brainRegionZh: '大脑皮质与脑叶',
      brainView: 'lateral',
      brainViewZh: '背外侧面观',
      brodmann: 'BA 4, 6, 8–12, 44–47',
      tracts: '皮质脊髓束 · 皮质核束 · 额桥束 · 弓状束',
      neurotransmitters: '谷氨酸 · 多巴胺 (中脑皮质通路调制)'
    },
    UBERON_0000451: {
      brainRegion: 'cortex',
      brainRegionZh: '大脑皮质与脑叶',
      brainView: 'lateral',
      brainViewZh: '背外侧面观',
      brodmann: 'BA 9, 10, 11, 12, 46, 47',
      tracts: '丘脑背内侧核-前额叶环路 · 钩束 · 扣带束 · 额纹状体环路',
      neurotransmitters: '多巴胺 (D1) · 去甲肾上腺素 (α2A) · 谷氨酸'
    },
    UBERON_0002702: {
      brainRegion: 'cortex',
      brainRegionZh: '大脑皮质与脑叶',
      brainView: 'lateral',
      brainViewZh: '背外侧面观',
      brodmann: 'BA 8, 9, 46 (dlPFC / FEF)',
      tracts: '背侧注意网络 · 额眼动区-上丘下行通路 · 上纵束',
      neurotransmitters: '谷氨酸 · 多巴胺 · 乙酰胆碱'
    },
    UBERON_0001872: {
      brainRegion: 'cortex',
      brainRegionZh: '大脑皮质与脑叶',
      brainView: 'lateral',
      brainViewZh: '背外侧面观',
      brodmann: 'BA 1, 2, 3, 5, 7, 39, 40',
      tracts: '丘脑腹后核-躯体感觉放射 · 视觉背侧通路 ("Where/How") · 上纵束',
      neurotransmitters: '谷氨酸 · GABA · 乙酰胆碱 (注意调制)'
    },
    UBERON_0001871: {
      brainRegion: 'cortex',
      brainRegionZh: '大脑皮质与脑叶',
      brainView: 'lateral',
      brainViewZh: '背外侧面观',
      brodmann: 'BA 20, 21, 22, 37, 38, 41, 42',
      tracts: '听放射 · 视觉腹侧通路 ("What") · 弓状束 · 下纵束',
      neurotransmitters: '谷氨酸 · GABA · 乙酰胆碱'
    },
    UBERON_0002771: {
      brainRegion: 'cortex',
      brainRegionZh: '大脑皮质与脑叶',
      brainView: 'lateral',
      brainViewZh: '背外侧面观',
      brodmann: 'BA 21 (腹侧语义枢纽)',
      tracts: '下额枕束 (IFOF) · 极囊腹侧语义通路 · 弓状束后段',
      neurotransmitters: '谷氨酸 · GABA'
    },
    UBERON_0002021: {
      brainRegion: 'cortex',
      brainRegionZh: '大脑皮质与脑叶',
      brainView: 'lateral',
      brainViewZh: '背外侧面观',
      brodmann: 'BA 17 (V1), 18 (V2), 19 (V3–V5)',
      tracts: '视放射 (外侧膝状体→距状沟) · 胼胝体压部 · 下纵束',
      neurotransmitters: '谷氨酸 · GABA (定向选择性侧抑制)'
    },
    UBERON_0003027: {
      brainRegion: 'limbic',
      brainRegionZh: '边缘系统',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: 'BA 23, 24, 29, 30, 31, 32, 33',
      tracts: '扣带束 · Papez 情绪记忆环路 · 突显网络 (ACC-前岛叶)',
      neurotransmitters: '谷氨酸 · 多巴胺 · 内源性阿片肽 (痛觉情绪调控)'
    },
    UBERON_0002421: {
      brainRegion: 'limbic',
      brainRegionZh: '边缘系统',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '三层古皮质 (DG / CA1–CA4 / 下托)',
      tracts: '三突触环路 (穿通纤维→苔藓纤维→Schaffer 侧支) · 穹窿→乳头体',
      neurotransmitters: '谷氨酸 (NMDA/AMPA 介导 LTP) · 乙酰胆碱 (内侧隔核驱动 theta 节律)'
    },
    UBERON_0001954: {
      brainRegion: 'limbic',
      brainRegionZh: '边缘系统',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: 'Cornu Ammonis (CA1 / CA2 / CA3)',
      tracts: 'CA3 递归自联想网络 · Schaffer 侧支→CA1 · 经下托/穹窿输出',
      neurotransmitters: '谷氨酸 (CA1 Sommer 区对缺氧谷氨酸兴奋毒性极敏感) · GABA'
    },
    UBERON_0001876: {
      brainRegion: 'limbic',
      brainRegionZh: '边缘系统',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '基底外侧核群 (BLA) / 中央核 (CeA) / 皮质内侧核',
      tracts: '终纹 (Stria terminalis) · 腹侧杏仁核传出通路 · 钩束',
      neurotransmitters: '谷氨酸 (恐惧条件化) · GABA (中央核门控) · 去甲肾上腺素'
    },
    UBERON_0001873: {
      brainRegion: 'basal_ganglia',
      brainRegionZh: '基底核与纹状体',
      brainView: 'axial',
      brainViewZh: '水平切面',
      brodmann: '背侧纹状体 (Caudate: 头/体/尾)',
      tracts: '皮质-纹状体-苍白球-丘脑-皮质联合环路 · 黑质纹状体通路',
      neurotransmitters: 'GABA (95% 中型多棘神经元) · 多巴胺 (D1/D2 调制) · 乙酰胆碱'
    },
    UBERON_0001874: {
      brainRegion: 'basal_ganglia',
      brainRegionZh: '基底核与纹状体',
      brainView: 'axial',
      brainViewZh: '水平切面',
      brodmann: '背侧纹状体 / 豆状核外侧部',
      tracts: '运动皮质-壳核-苍白球直接/间接通路 · 黑质致密部多巴胺投射',
      neurotransmitters: 'GABA · 多巴胺 · P 物质 / 脑啡肽'
    },
    UBERON_0001875: {
      brainRegion: 'basal_ganglia',
      brainRegionZh: '基底核与纹状体',
      brainView: 'axial',
      brainViewZh: '水平切面',
      brodmann: '苍白球外段 (GPe) / 内段 (GPi)',
      tracts: '豆状袢 · 豆状束 · 丘脑束 (GPi→丘脑 VA/VL 核)',
      neurotransmitters: 'GABA (高频持续性抑制输出，调控丘脑-皮质门控)'
    },
    UBERON_0001882: {
      brainRegion: 'basal_ganglia',
      brainRegionZh: '基底核与纹状体',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '腹侧纹状体 (核心 Core / 壳区 Shell)',
      tracts: '中脑边缘奖赏通路 (VTA→NAc) · 杏仁核/海马/前额叶会聚投射',
      neurotransmitters: '多巴胺 (奖赏预测误差) · GABA · 谷氨酸'
    },
    UBERON_0002038: {
      brainRegion: 'basal_ganglia',
      brainRegionZh: '基底核与纹状体',
      brainView: 'ventral',
      brainViewZh: '腹侧面 / 中脑切面',
      brodmann: '致密部 (SNc) / 网状部 (SNr)',
      tracts: '黑质-纹状体多巴胺通路 (SNc→背侧纹状体) · SNr→丘脑/上丘',
      neurotransmitters: '多巴胺 (SNc，含神经黑色素) · GABA (SNr)'
    },
    UBERON_0001894: {
      brainRegion: 'diencephalon',
      brainRegionZh: '间脑与神经内分泌',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '背侧丘脑 / 下丘脑 / 上丘脑 / 底丘脑',
      tracts: '内囊丘脑放射 · 乳头丘脑束 · 下丘脑-垂体门脉及神经通路',
      neurotransmitters: '谷氨酸 · GABA · 多种下丘脑神经肽'
    },
    UBERON_0001897: {
      brainRegion: 'diencephalon',
      brainRegionZh: '间脑与神经内分泌',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '前核 / 内侧核 / 腹前·腹外侧·腹后核 / 外·内侧膝状体',
      tracts: '丘脑皮质往返环路 · 脊髓丘脑束 · 内侧丘系 · 视/听放射',
      neurotransmitters: '谷氨酸 (中继神经元) · GABA (丘脑网状核门控睡眠纺锤波)'
    },
    UBERON_0001898: {
      brainRegion: 'diencephalon',
      brainRegionZh: '间脑与神经内分泌',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '视交叉上核 (SCN) / 室旁核 (PVN) / 视上核 (SON) / 弓状核',
      tracts: '下丘脑-垂体轴 (HPA/HPT/HPG) · 内侧前脑束 · 背侧纵束',
      neurotransmitters: 'CRH / TRH / GnRH · 抗利尿激素 (ADH) · 催产素 · 食欲素 (Orexin)'
    },
    UBERON_0001905: {
      brainRegion: 'diencephalon',
      brainRegionZh: '间脑与神经内分泌',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '上丘脑 (松果体细胞 / 脑砂钙化)',
      tracts: '视网膜→SCN→室旁核→颈上神经节→松果体多突触光周期通路',
      neurotransmitters: '褪黑素 (Melatonin，色氨酸→5-HT→褪黑素) · 去甲肾上腺素 (β1 受体激活)'
    },
    UBERON_0002148: {
      brainRegion: 'brainstem_cerebellum',
      brainRegionZh: '脑干与小脑',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '脑桥背盖蓝斑核 (A6 核团)',
      tracts: '背侧去甲肾上腺素能上行束 (投射全皮质、海马、杏仁核、小脑与脊髓)',
      neurotransmitters: '去甲肾上腺素 (中枢最主要来源，驱动觉醒、警觉与应激)'
    },
    UBERON_0001896: {
      brainRegion: 'brainstem_cerebellum',
      brainRegionZh: '脑干与小脑',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '延髓 (CN IX–XII 核团 · 孤束核 · 疑核 · 锥体交叉)',
      tracts: '皮质脊髓束锥体交叉 · 内侧丘系交叉 · 橄榄小脑爬行纤维',
      neurotransmitters: '谷氨酸 (呼吸节律前包钦格复合体) · 乙酰胆碱 (迷走背核) · 5-HT'
    },
    UBERON_0002037: {
      brainRegion: 'brainstem_cerebellum',
      brainRegionZh: '脑干与小脑',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面 / 背外侧面',
      brodmann: '三层小脑皮质 (分子层 / 浦肯野层 / 颗粒层) + 深部核团',
      tracts: '皮质-脑桥-小脑-齿状核-丘脑环路 · 上/中/下三对小脑脚',
      neurotransmitters: 'GABA (浦肯野细胞唯一输出) · 谷氨酸 (颗粒细胞平行纤维 & 爬行纤维)'
    },
    UBERON_0002245: {
      brainRegion: 'brainstem_cerebellum',
      brainRegionZh: '脑干与小脑',
      brainView: 'lateral',
      brainViewZh: '背外侧面观',
      brodmann: '大脑小脑 (新小脑外侧部 + 齿状核)',
      tracts: '大脑皮质→脑桥核→对侧小脑中脚→齿状核→对侧丘脑 VL→运动皮质',
      neurotransmitters: 'GABA (浦肯野细胞) · 谷氨酸 (苔藓纤维 / 爬行纤维)'
    },
    UBERON_0002285: {
      brainRegion: 'meninges_ventricles',
      brainRegionZh: '脑室与脑膜',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '侧脑室 (前角 / 中央部 / 后角 / 下角 + 脉络丛)',
      tracts: 'CSF 循环：侧脑室→室间孔 (Monro)→第三脑室→中脑导水管→第四脑室',
      neurotransmitters: '脑脊液离子稳态 (日分泌 ≈ 500 mL，容积 ≈ 150 mL)'
    },
    UBERON_0002360: {
      brainRegion: 'meninges_ventricles',
      brainRegionZh: '脑室与脑膜',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '三层脑膜 (硬脑膜 / 蛛网膜 / 软脑膜)',
      tracts: '蛛网膜下腔 CSF 循环 · 蛛网膜颗粒重吸收至上矢状窦 · 脑膜淋巴管',
      neurotransmitters: '三叉神经痛觉传入 (CGRP 参与偏头痛与脑膜刺激痛)'
    },
    UBERON_0002363: {
      brainRegion: 'meninges_ventricles',
      brainRegionZh: '脑室与脑膜',
      brainView: 'sagittal',
      brainViewZh: '正中矢状面',
      brodmann: '硬脑膜 (骨膜层 + 脑膜层，形成大脑镰与小脑幕)',
      tracts: '硬脑膜静脉窦引流 (上/下矢状窦、横窦、乙状窦→颈内静脉)',
      neurotransmitters: '三叉神经 V1–V3 与迷走神经脑膜支痛觉感受器'
    }
  };

  if (global.ANATOMY_BRAIN_DATA) {
    Object.keys(BRAIN_NEURO_META).forEach(function (id) {
      if (global.ANATOMY_BRAIN_DATA[id]) {
        Object.assign(global.ANATOMY_BRAIN_DATA[id], BRAIN_NEURO_META[id]);
      }
    });
  }
})(window);
