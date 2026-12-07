(function (global) {
  'use strict';

  const QUIZ_BANK = [
    {
      id: 'q1',
      plate: 'brain',
      targetId: 'UBERON_0002421',
      kicker: 'NEUROANATOMY · MEMORY',
      prompt: '患者心搏骤停复苏后出现严重的顺行性遗忘，无法形成新的长期情景记忆，但幼年记忆与骑车技能完好。最易因缺氧发生选择性损伤的结构是？',
      options: [
        { id: 'UBERON_0002421', label: '海马结构（尤其 CA1 区）' },
        { id: 'UBERON_0002037', label: '小脑半球' },
        { id: 'UBERON_0001874', label: '壳核' },
        { id: 'UBERON_0002021', label: '枕叶初级视皮质' }
      ],
      explanation: '海马结构（特别是 CA1 / Sommer 易损区）对缺氧缺血及谷氨酸兴奋性毒性极度敏感，双侧受损产生典型的顺行性陈述性记忆障碍，而小脑与纹状体介导的程序性技能得以保留。'
    },
    {
      id: 'q2',
      plate: 'brain',
      targetId: 'UBERON_0002038',
      kicker: 'BASAL GANGLIA · MOVEMENT',
      prompt: '68 岁男性进行性右侧静止性“搓丸样”震颤、齿轮样肌强直及步态慌张。脑干病理切片最可能见哪一核团的神经黑色素明显褪色？',
      options: [
        { id: 'UBERON_0002038', label: '黑质致密部 (Substantia nigra)' },
        { id: 'UBERON_0001905', label: '松果体 (Pineal body)' },
        { id: 'UBERON_0001898', label: '下丘脑视交叉上核' },
        { id: 'UBERON_0001882', label: '伏隔核' }
      ],
      explanation: '帕金森病的核心病理为中脑黑质致密部多巴胺能神经元变性缺失伴 Lewy 小体沉积，导致纹状体（尤其后部壳核）多巴胺耗竭。'
    },
    {
      id: 'q3',
      plate: 'brain',
      targetId: 'UBERON_0001872',
      kicker: 'CORTICAL LOCALIZATION',
      prompt: '急性卒中后，患者画钟测验仅画出右侧 12 至 6 的数字，且进食时只吃餐盘右半侧食物。最可能的受损脑叶位于？',
      options: [
        { id: 'UBERON_0001872', label: '非优势侧（右侧）顶叶' },
        { id: 'UBERON_0002021', label: '双侧枕叶' },
        { id: 'UBERON_0001876', label: '左侧杏仁核' },
        { id: 'UBERON_0001896', label: '延髓内侧部' }
      ],
      explanation: '右侧顶叶主导双侧三维空间注意网络；其急性梗死常导致典型的左侧半侧空间忽略（Hemineglect），即使初级视野本身可能未完全丧失。'
    },
    {
      id: 'q4',
      plate: 'brain',
      targetId: 'UBERON_0001896',
      kicker: 'BRAINSTEM · VASCULAR',
      prompt: '患者突发眩晕、声音嘶哑、吞咽困难，查体见右侧面部痛温觉减退、右侧 Horner 征及左侧躯干四肢痛温觉减退。病变最可能位于？',
      options: [
        { id: 'UBERON_0001896', label: '延髓背外侧（Wallenberg 综合征）' },
        { id: 'UBERON_0001875', label: '苍白球内侧部' },
        { id: 'UBERON_0001870', label: '额叶中央前回' },
        { id: 'UBERON_0001897', label: '丘脑前核' }
      ],
      explanation: '小脑后下动脉（PICA）或椎动脉闭塞引起延髓背外侧梗死，累及疑核、三叉神经脊束核、下行交感纤维与脊髓丘脑束，形成经典的交叉性感觉与球麻痹表现。'
    },
    {
      id: 'q5',
      plate: 'male',
      targetId: 'UBERON_0000948',
      kicker: 'CARDIOLOGY · HEMODYNAMICS',
      prompt: '心尖部最易在左锁骨中线第 5 肋间触及搏动，而心尖部吹风样全收缩期杂音向左腋下传导，最典型提示哪一瓣膜反流？',
      options: [
        { id: 'UBERON_0002135', label: '二尖瓣 (Mitral valve)' },
        { id: 'UBERON_0002146', label: '肺动脉瓣 (Pulmonary valve)' },
        { id: 'UBERON_0002134', label: '三尖瓣 (Tricuspid valve)' },
        { id: 'UBERON_0000947', label: '升主动脉根部' }
      ],
      explanation: '二尖瓣位于左心房与左心室之间，其听诊区位于心尖部；二尖瓣关闭不全时左室收缩期高压血流反流入左房，产生高调吹风样全收缩期杂音并向左腋下传导。'
    },
    {
      id: 'q6',
      plate: 'male',
      targetId: 'UBERON_0001264',
      kicker: 'GASTROENTEROLOGY · ENDOCRINE',
      prompt: '某腹膜后器官兼具外分泌（分泌胰蛋白酶原与碳酸氢盐入十二指肠）与内分泌（胰岛分泌胰岛素与胰高血糖素）双重功能，该器官是？',
      options: [
        { id: 'UBERON_0001264', label: '胰腺 (Pancreas)' },
        { id: 'UBERON_0002106', label: '脾脏 (Spleen)' },
        { id: 'UBERON_0002110', label: '胆囊 (Gallbladder)' },
        { id: 'UBERON_0002369', label: '肾上腺 (Adrenal gland)' }
      ],
      explanation: '胰腺横卧于 L1–L2 椎体前方腹膜后间隙，98% 为外分泌腺泡与导管系统，约 1–2% 为朗格汉斯胰岛内分泌细胞。'
    },
    {
      id: 'q7',
      plate: 'male',
      targetId: 'UBERON_0002107',
      kicker: 'HEPATOBILIARY · PORTAL SYSTEM',
      prompt: '肝脏具有独特的双重血供机制，其中约 70–75% 的血流量与富含肠道吸收营养物质的血液来源于？',
      options: [
        { id: 'UBERON_0002107', label: '肝门静脉系统（占肝脏 75% 血供）' },
        { id: 'UBERON_0000947', label: '单纯胸主动脉直接分支' },
        { id: 'UBERON_0002106', label: '单纯脾动脉末梢支' },
        { id: 'UBERON_0002113', label: '肾静脉侧支吻合' }
      ],
      explanation: '肝脏同时接受肝固有动脉（约 25% 血量、50% 氧供）与门静脉（约 75% 血量、来自胃肠脾胰的营养与首过代谢底物）的双重灌注。'
    },
    {
      id: 'q8',
      plate: 'male',
      targetId: 'UBERON_0002113',
      kicker: 'NEPHROLOGY · PHYSIOLOGY',
      prompt: '左右两侧成对的腹膜后实质器官，虽仅占体重不到 0.5%，却接收约 20–25% 的心输出量，每日滤过约 180 L 原尿。该器官为？',
      options: [
        { id: 'UBERON_0002113', label: '肾脏 (Kidney)' },
        { id: 'UBERON_0002369', label: '肾上腺 (Adrenal gland)' },
        { id: 'UBERON_0002046', label: '甲状腺 (Thyroid gland)' },
        { id: 'UBERON_0002106', label: '脾脏 (Spleen)' }
      ],
      explanation: '双肾每分钟接受约 1,100–1,200 mL 肾血流量，经约 200 万个肾单位完成超滤、重吸收与分泌，同时合成促红细胞生成素（EPO）与肾素。'
    },
    {
      id: 'q9',
      plate: 'male',
      targetId: 'UBERON_0002046',
      kicker: 'ENDOCRINOLOGY · NECK ANATOMY',
      prompt: '位于颈前部喉结下方、紧贴气管第 2–4 软骨环前外侧的“H”形内分泌腺，其术后最需警惕损伤紧邻背侧的哪条神经导致声音嘶哑？',
      options: [
        { id: 'UBERON_0002046', label: '甲状腺（毗邻喉返神经）' },
        { id: 'UBERON_0001831', label: '腮腺（毗邻面神经）' },
        { id: 'UBERON_0002369', label: '肾上腺（毗邻内脏大神经）' },
        { id: 'UBERON_0000007', label: '垂体（毗邻视交叉）' }
      ],
      explanation: '甲状腺紧贴气管食管沟内的喉返神经及背侧的甲状旁腺；甲状腺手术中保护喉返神经与甲状旁腺血供是核心解剖要点。'
    },
    {
      id: 'q10',
      plate: 'brain',
      targetId: 'UBERON_0001898',
      kicker: 'NEUROENDOCRINOLOGY · HOMEOSTASIS',
      prompt: '颅咽管瘤术后患者出现极度口渴、每日排出超过 6 L 稀释低渗尿，血钠升高。最可能受损并导致抗利尿激素（ADH）分泌不足的结构是？',
      options: [
        { id: 'UBERON_0001898', label: '下丘脑视上核/室旁核及垂体柄' },
        { id: 'UBERON_0001905', label: '松果体' },
        { id: 'UBERON_0002285', label: '侧脑室脉络丛' },
        { id: 'UBERON_0001873', label: '尾状核头' }
      ],
      explanation: '抗利尿激素（精氨酸加压素 ADH）由下丘脑视上核与室旁核神经元合成，经垂体柄运至神经垂体释放；受损后引起中枢性尿崩症。'
    },
    {
      id: 'q11',
      plate: 'male',
      targetId: 'UBERON_0001134',
      kicker: 'MYOLOGY · PERIPHERAL NERVE',
      prompt: '腓骨小头骨折后患者行走呈典型“跨阈步态”（足下垂、不能背屈足部），受累最明显的骨骼肌及其支配神经是？',
      options: [
        { id: 'UBERON_0001134', label: '胫骨前肌（腓深神经支配）' },
        { id: 'UBERON_0001103', label: '膈肌（膈神经支配）' },
        { id: 'UBERON_0001135', label: '血管平滑肌（自主神经支配）' },
        { id: 'UBERON_00024818', label: '股四头肌（股神经支配）' }
      ],
      explanation: '腓总神经绕行腓骨颈处位置表浅极易受损，其终支腓深神经支配小腿前群肌（以胫骨前肌为主），麻痹后踝关节无法背屈而出现足下垂。'
    },
    {
      id: 'q12',
      plate: 'male',
      targetId: 'UBERON_0001103',
      kicker: 'THORACIC ANATOMY · RESPIRATION',
      prompt: '关于分隔胸腹腔的主要吸气动力肌——膈肌的三大裂孔平面对应关系，下列哪项完全正确？',
      options: [
        { id: 'UBERON_0001103', label: '腔静脉孔 T8 · 食管裂孔 T10 · 主动脉裂孔 T12' },
        { id: 'UBERON_0002048', label: '腔静脉孔 T12 · 食管裂孔 T10 · 主动脉裂孔 T8' },
        { id: 'UBERON_0001043', label: '腔静脉孔 T6 · 食管裂孔 T8 · 主动脉裂孔 T10' },
        { id: 'UBERON_0000947', label: '腔静脉孔 T10 · 食管裂孔 T12 · 主动脉裂孔 L2' }
      ],
      explanation: '经典解剖记忆口诀对应 T8 腔静脉孔（下腔静脉）、T10 食管裂孔（食管与迷走神经干）、T12 主动脉裂孔（腹主动脉、胸导管、奇静脉）。'
    },
    {
      id: 'q13',
      plate: 'female',
      targetId: 'UBERON_0003889',
      kicker: 'GYNECOLOGY · EMERGENCY',
      prompt: '育龄女性停经 48 天后突发一侧下腹撕裂样剧痛伴休克征象，尿 hCG 阳性，后穹窿穿刺抽出暗红不凝血。最常见的受精卵异常着床部位是？',
      options: [
        { id: 'UBERON_0003889', label: '输卵管壶腹部' },
        { id: 'UBERON_0000992', label: '卵巢皮质' },
        { id: 'UBERON_0000002', label: '子宫颈管' },
        { id: 'UBERON_0000996', label: '阴道后穹窿' }
      ],
      explanation: '输卵管妊娠占异位妊娠 95% 以上，其中管腔宽大、皱襞繁密的壶腹部占绝大多数（约 70–80%），破裂后盆腔大出血积聚于直肠子宫陷凹（Douglas 陷凹）。'
    },
    {
      id: 'q14',
      plate: 'female',
      targetId: 'UBERON_0000002',
      kicker: 'GYNECOLOGIC ONCOLOGY · SCREENING',
      prompt: '高危型人乳头瘤病毒（HPV 16/18）持续感染最易诱发宫颈鳞状上皮内病变及浸润癌的特定解剖区域是？',
      options: [
        { id: 'UBERON_0000002', label: '子宫颈鳞柱交界转化区 (TZ)' },
        { id: 'UBERON_0001295', label: '子宫底功能层内膜' },
        { id: 'UBERON_0000992', label: '卵巢门髓质' },
        { id: 'UBERON_0001987', label: '胎盘绒毛间隙' }
      ],
      explanation: '子宫颈原始与生理鳞柱交界之间的转化区（Transformation Zone）处于活跃的鳞状化生状态，未成熟化生基底细胞对高危型 HPV 整合最为易感。'
    }
  ];

  // Structures well-suited for "Click-to-Locate" on each plate
  const LOCATE_POOL = {
    male: [
      'UBERON_0000948', 'UBERON_0002048', 'UBERON_0002107', 'UBERON_0000945',
      'UBERON_0002113', 'UBERON_0002106', 'UBERON_0001264', 'UBERON_0002110',
      'UBERON_0002046', 'UBERON_0000947', 'UBERON_0003126', 'UBERON_0001103',
      'UBERON_0001134', 'UBERON_0001155', 'UBERON_0002108', 'UBERON_0001255',
      'UBERON_0001043', 'UBERON_0002369', 'UBERON_0000473', 'UBERON_0002367',
      'UBERON_0000955', 'UBERON_0002240', 'UBERON_0002037', 'UBERON_0000007',
      'UBERON_0001154'
    ],
    female: [
      'UBERON_0000995', 'UBERON_0000992', 'UBERON_0003889', 'UBERON_0000002',
      'UBERON_0001295', 'UBERON_0000996', 'UBERON_0001987', 'UBERON_0000948',
      'UBERON_0002048', 'UBERON_0002107', 'UBERON_0000945', 'UBERON_0002113',
      'UBERON_0002106', 'UBERON_0001264', 'UBERON_0002046', 'UBERON_0001103',
      'UBERON_0001134', 'UBERON_0001155', 'UBERON_0002108', 'UBERON_0001255',
      'UBERON_0000955', 'UBERON_0002037'
    ],
    brain: [
      'UBERON_0001870', 'UBERON_0000451', 'UBERON_0001872', 'UBERON_0001871',
      'UBERON_0002021', 'UBERON_0003027', 'UBERON_0002421', 'UBERON_0001876',
      'UBERON_0001873', 'UBERON_0001874', 'UBERON_0001875', 'UBERON_0001882',
      'UBERON_0001897', 'UBERON_0001898', 'UBERON_0001905', 'UBERON_0002038',
      'UBERON_0002148', 'UBERON_0001896', 'UBERON_0002037', 'UBERON_0002285'
    ]
  };

  global.ANATOMY_QUIZ_BANK = QUIZ_BANK;
  global.ANATOMY_LOCATE_POOL = LOCATE_POOL;
})(window);
