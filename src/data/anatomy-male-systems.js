(function (global) {
  'use strict';

  const MALE_SYSTEMS = {
    // ==================== NERVOUS & SENSORY (WHOLE BODY) ====================
    UBERON_0000955: {
      id: 'UBERON_0000955',
      nameZh: '脑 (全脑)',
      nameEn: 'Brain',
      latin: 'Encephalon',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male'],
      summary: '中枢神经系统的最高统帅器官，由大脑两半球、间脑、小脑与脑干组成，以仅占体重 2% 的质量消耗全身约 20% 的氧与葡萄糖。',
      location: '居坚固颅腔内，受三层脑膜与脑脊液浮力双重保护，下经枕骨大孔延续为脊髓。',
      metrics: [
        { label: '成人重量', value: '1,300–1,450 g' },
        { label: '神经元总数', value: '≈ 8.6 × 10¹⁰' },
        { label: '脑血流量', value: '≈ 750 mL/min (15% CO)' },
        { label: '耗氧占比', value: '≈ 全身 20%' }
      ],
      functions: [
        '整合内外环境感觉、产生意识思维、语言记忆与复杂社会情感',
        '规划执行随意运动并经小脑与基底节实时校正姿态与流畅性',
        '经脑干与下丘脑自动维持呼吸、循环、体温与内分泌生命稳态'
      ],
      physiology: '脑组织几乎无糖原与氧气储备，完全中断灌注 10 秒即可致意识丧失、4–6 分钟即开始不可逆神经元坏死；血脑屏障（BBB）严格筛选入脑分子以维护突触微环境稳态。',
      bloodSupply: '前循环（双侧颈内动脉）与后循环（双侧椎-基底动脉）在颅底吻合成 Willis 环，互为侧支代偿。',
      innervation: '发出 12 对脑神经支配头颈感觉运动及胸腹内脏副交感功能。',
      histology: '灰质（神经元胞体与突触）与白质（有髓神经纤维束）高度分区，配以星形、少突与小胶质细胞。',
      relatedIds: ['UBERON_0000956', 'UBERON_0002037', 'UBERON_0002240', 'UBERON_0000007'],
      clinicalSummary: '可切换至“图版 II · 脑部解剖”深入查看皮质脑叶、边缘系统、基底节、间脑与脑干的精细分区。',
      pathologies: [
        { name: '脑卒中（缺血性 / 出血性）', note: '“时间就是大脑”，急性缺血性卒中每延误 1 分钟约损失 190 万个神经元，需争分夺秒溶栓/取栓。' },
        { name: '颅内压增高与脑疝', note: '颅腔容积固定（Monro-Kellie 学说），血肿或肿瘤占位易引发小脑幕切迹疝或枕骨大孔疝。' }
      ],
      diagnostics: '急诊头颅 CT（排除出血）、多模态 MRI/MRA、脑电图与腰椎穿刺脑脊液分析。'
    },

    UBERON_0002240: {
      id: 'UBERON_0002240',
      nameZh: '脊髓',
      nameEn: 'Spinal cord',
      latin: 'Medulla spinalis',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male'],
      summary: '走行于椎管内的圆柱状中枢神经干道，既是脑与躯干四肢间上下行信息高速公路，亦能独立完成牵张反射与屈肌退缩等节段性反射。',
      location: '上接枕骨大孔平面延髓，下止于成人 L1–L2 椎体间圆锥（下方为马尾神经），发出 31 对脊神经（8 颈、12 胸、5 腰、5 骶、1 尾）。',
      metrics: [
        { label: '成人长度', value: '42–45 cm' },
        { label: '脊髓节段', value: '31 对 (C8 T12 L5 S5 Co1)' },
        { label: '圆锥下端', value: '成人 L1–L2 椎体水平' },
        { label: '两大膨大', value: '颈膨大 / 腰骶膨大' }
      ],
      functions: [
        '上行传导束：后索传精细触觉/本体觉；脊髓丘脑束传对侧痛温觉',
        '下行传导束：皮质脊髓侧束传随意运动指令至前角下运动神经元',
        '节段灰质直接整合膝跳反射、痛觉退缩反射及排尿/排便自主反射'
      ],
      physiology: '脊髓灰质居中呈蝴蝶形（前角司运动、后角司感觉、T1–L2 侧角为交感节前神经元），白质包绕在外。成人腰椎穿刺选 L3–L4 或 L4–L5 间隙以避开脊髓圆锥。',
      bloodSupply: '1 支脊髓前动脉（供应前 2/3）与 2 支脊髓后动脉（供应后 1/3），中下胸段高度依赖 Adamkiewicz 根大动脉补给。',
      innervation: '经前根发出运动纤维、经后根（含背根神经节）接收躯体与内脏感觉纤维。',
      histology: '中央管周围为“H”形灰质，外周分前索、侧索与后索有髓白质纤维束。',
      relatedIds: ['UBERON_0001896', 'UBERON_0001021', 'UBERON_0000955'],
      clinicalSummary: '不同横断面定位损伤产生极富特征的脊髓综合征，是神经病学定位诊断的典范。',
      pathologies: [
        { name: 'Brown-Séquard 综合征（脊髓半切）', note: '病灶平面以下同侧痉挛性瘫痪与深感觉丧失，对侧痛温觉丧失。' },
        { name: '脊髓前动脉综合征', note: '前 2/3 缺血致双侧运动瘫痪与痛温觉丧失，但后索精细触觉与本体觉保留。' }
      ],
      diagnostics: '全脊柱 MRI（排查压迫、脊髓炎与脱髓鞘）、体感/运动诱发电位（SSEP/MEP）。'
    },

    UBERON_0001021: {
      id: 'UBERON_0001021',
      nameZh: '周围神经',
      nameEn: 'Nerve',
      latin: 'Nervus periphericus',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male'],
      summary: '由成束有髓与无髓神经纤维及三层结缔组织鞘膜构成的周围神经干，负责在中枢神经系统与全身肌肉、感觉末梢及内脏器官间高速双向传导动作电位。',
      location: '遍布全身软组织、肌间隙与骨纤维管道，含 12 对脑神经、31 对脊神经及其分支（臂丛、腰骶丛等）。',
      metrics: [
        { label: 'Aα 有髓传导速', value: '80–120 m/s' },
        { label: 'C 无髓传导速', value: '0.5–2.0 m/s' },
        { label: '三层包膜', value: '神经内膜 / 束膜 / 外膜' },
        { label: '轴突再生速', value: '≈ 1 mm / 日' }
      ],
      functions: [
        '躯体感觉纤维将触压、痛温与本体觉高速传回脊髓与脑干',
        '躯体运动纤维于神经肌肉接头释放乙酰胆碱驱动骨骼肌收缩',
        '自主神经纤维调节血管舒缩、汗腺分泌与内脏平滑肌活动'
      ],
      physiology: '施万细胞（Schwann cells）包绕形成髓鞘并在郎飞结间留出钠离子通道富集区，实现高效“跳跃式传导”；不同于中枢神经，周围神经在神经内膜管完整时具备显著的轴突再生能力（Wallerian 变性后再生）。',
      bloodSupply: '伴行血管分出的神经滋养血管（vasa nervorum）沿神经外膜与束膜纵行吻合。',
      innervation: '神经外膜本身受细小神经鞘神经（nervi nervorum）支配，牵拉或炎症可诱发神经根性痛。',
      histology: '神经内膜包裹单根轴突-施万细胞单位，神经束膜围成血-神经屏障，致密神经外膜整合多束神经纤维。',
      relatedIds: ['UBERON_0002240', 'UBERON_0001134', 'UBERON_0000955'],
      clinicalSummary: '代谢性（糖尿病）、免疫性（吉兰-巴雷综合征）与机械卡压性（腕管综合征）病变是最常见的周围神经病。',
      pathologies: [
        { name: '糖尿病周围神经病变', note: '典型呈“手套-袜套样”远端对称性麻木刺痛与振动觉减退，显著增加糖尿病足溃疡风险。' },
        { name: '吉兰-巴雷综合征 (GBS)', note: '感染后急性自身免疫性脱髓鞘多发神经根神经病，表现为对称性上升性弛缓瘫痪与腱反射消失。' }
      ],
      diagnostics: '神经传导速度测定（NCS）与肌电图（EMG）、高分辨神经超声、腰穿（GBS 见蛋白-细胞分离）。'
    },

    UBERON_0000970: {
      id: 'UBERON_0000970',
      nameZh: '眼',
      nameEn: 'Eye',
      latin: 'Oculus',
      system: 'sensory',
      systemZh: '感觉器官与头颈',
      plates: ['male'],
      summary: '高度精密的生物光学成像与光感受器官，经角膜与晶状体屈光系统将外界光线聚焦于视网膜，转化为神经脉冲传向视觉中枢。',
      location: '成对居骨性眼眶内，由六条眼外肌精密协同运动，外有眼睑、结膜与泪器保护润滑。',
      metrics: [
        { label: '眼球前后径', value: '≈ 24 mm' },
        { label: '总屈光力', value: '≈ +58–60 D (角膜占 2/3)' },
        { label: '正常眼压', value: '10–21 mmHg' },
        { label: '主导脑神经', value: 'CN II, III, IV, VI' }
      ],
      functions: [
        '角膜与晶状体（睫状肌调节变焦）将远近物体清晰成像于黄斑中心凹',
        '虹膜括约肌/开大肌借瞳孔对光反射动态调节入眼光通量',
        '睫状体分泌房水经小梁网排出，维持眼球形态与无血管晶状体营养'
      ],
      physiology: '眼球壁分三层：外层纤维膜（角膜与巩膜）、中层葡萄膜（虹膜、睫状体、脉络膜）及内层神经膜（视网膜）。瞳孔对光反射传入经 CN II，传出经 CN III 副交感纤维。',
      bloodSupply: '眼动脉（颈内动脉首支）分出视网膜中央动脉与睫状动脉；静脉经眼静脉汇入海绵窦。',
      innervation: '视神经（CN II）司视觉；CN III/IV/VI 司眼外肌运动；三叉神经眼支（CN V1）司角膜极敏锐感觉。',
      histology: '透明无血管角膜（规则排列的胶原板层）、弹性晶状体囊与高代谢脉络膜血管床。',
      relatedIds: ['UBERON_0000966', 'UBERON_0002021', 'UBERON_0000955'],
      clinicalSummary: '白内障、青光眼、糖尿病视网膜病变与年龄相关性黄斑变性是全球致盲四大主因。',
      pathologies: [
        { name: '青光眼', note: '眼压升高或视神经灌注不足致视杯扩大与进行性不可逆周边视野缺损（急性闭角型表现为剧烈眼痛、虹视与角膜雾状水肿）。' },
        { name: '白内障', note: '晶状体蛋白变性混浊致渐进性无痛视力下降与眩光，超乳人工晶体植入术疗效确切。' }
      ],
      diagnostics: '裂隙灯显微镜检查、非接触/Goldmann 眼压测定、直接眼底镜与光学相干断层扫描（OCT）。'
    },

    UBERON_0000966: {
      id: 'UBERON_0000966',
      nameZh: '视网膜',
      nameEn: 'Retina',
      latin: 'Retina',
      system: 'sensory',
      systemZh: '感觉器官与头颈',
      plates: ['male'],
      aliasOf: 'UBERON_0000970',
      summary: '胚胎期直接源自间脑外突的中枢神经扩展组织，借视杆与视锥光感受器完成光电信号转导，经双极与神经节细胞预处理后沿视神经输出。',
      location: '衬贴于眼球后部脉络膜内面，后极部为黄斑中心凹（高分辨色觉中心），鼻侧为视神经乳头（生理盲点）。',
      metrics: [
        { label: '视杆细胞数', value: '≈ 1.2 × 10⁸ (暗视觉)' },
        { label: '视锥细胞数', value: '≈ 6 × 10⁶ (色觉/高分辨)' },
        { label: '组织学分层', value: '10 层精密神经网' },
        { label: '神经节轴突', value: '≈ 1.2 × 10⁶ (视神经)' }
      ],
      functions: [
        '视锥细胞（红/绿/蓝三色视蛋白）密集于黄斑中心凹，负责明视觉与精细分辨率',
        '视杆细胞（视紫红质）分布于周边，对微弱光线极敏感，主导暗适应与夜间视觉',
        '水平与无长突细胞实施侧抑制，在信号离开眼球前即完成边缘对比度增强'
      ],
      physiology: '光转导呈独特的“暗去极化、光超极化”机制：光子异构化 11-顺式视黄醛激活转导素与 PDE，降解 cGMP 关闭钠通道，引起光感受器超极化并减少谷氨酸释放。',
      bloodSupply: '内层由视网膜中央动脉（终末动脉）供血，外层光感受器由脉络膜毛细血管网供血。',
      innervation: '神经节细胞轴突汇集成视神经（CN II），经视交叉（鼻侧半纤维交叉）达丘脑外侧膝状体。',
      histology: '由外向内分 10 层，最外层为视网膜色素上皮（RPE，吞噬脱落外节、吸收杂散光与维持血-视网膜外屏障）。',
      relatedIds: ['UBERON_0000970', 'UBERON_0002021', 'UBERON_0001897'],
      clinicalSummary: '眼底检查是临床唯一能直接无创观察人体活体微血管与中枢神经末梢的窗口。',
      pathologies: [
        { name: '视网膜中央动脉阻塞 (CRAO)', note: '突发无痛性单眼骤盲，眼底呈苍白水肿伴黄斑区典型“樱桃红斑”，属眼科急症。' },
        { name: '视网膜脱离', note: '神经感觉层与 RPE 分离，表现为突发闪光感、飞蚊增多与视野幕布样遮挡。' }
      ],
      diagnostics: '散瞳眼底照相、黄斑 OCT、荧光素眼底血管造影（FFA）与视网膜电图（ERG）。'
    },

    UBERON_0000004: {
      id: 'UBERON_0000004',
      nameZh: '鼻',
      nameEn: 'Nose',
      latin: 'Nasus',
      system: 'sensory',
      systemZh: '感觉器官与头颈',
      plates: ['male'],
      summary: '呼吸道的起始门户与嗅觉感受器官，负责将吸入空气过滤、加温至接近体温并湿化至饱和，同时作为发声共鸣腔与嗅觉化学探测站。',
      location: '居面部正中，由外鼻骨软骨支架、左右鼻腔（内含上中下鼻甲）及开口相通的四对鼻旁窦构成。',
      metrics: [
        { label: '日处理空气', value: '≈ 10,000–15,000 L' },
        { label: '嗅黏膜面积', value: '≈ 2–5 cm² (双侧顶部)' },
        { label: '四对鼻旁窦', value: '额 / 上颌 / 筛 / 蝶窦' },
        { label: '鼻周期节律', value: '2–6 小时交替充血' }
      ],
      functions: [
        '鼻甲增大黏膜湍流接触面，瞬间加温湿化空气并借鼻毛与黏液滞留微粒',
        '鼻腔顶壁嗅上皮的双极嗅神经元直接将气味分子信号经筛板传至嗅球（CN I）',
        '鼻旁窦减轻颅骨重量并提供发声共鸣与黏液引流'
      ],
      physiology: '下鼻甲黏膜下富含海绵状静脉丛，受自主神经周期性调控产生交替性充血消肿（生理性鼻周期）。',
      bloodSupply: '颈内动脉（筛前/筛后动脉）与颈外动脉（蝶腭动脉、腭大动脉、上唇动脉）在鼻中隔前下方形成密集的 Kiesselbach 血管丛。',
      innervation: '嗅神经（CN I）司嗅觉；三叉神经 V1/V2 司黏膜痛触觉与喷嚏反射。',
      histology: '绝大部覆以假复层纤毛柱状呼吸上皮，顶部嗅区为特化无纤毛嗅上皮。',
      relatedIds: ['UBERON_0001706', 'UBERON_0001728', 'UBERON_0000341'],
      clinicalSummary: '外鼻与上唇的“面部危险三角区”静脉无瓣膜且经眼静脉通海绵窦，感染切忌挤压以防海绵窦血栓性静脉炎。',
      pathologies: [
        { name: '过敏性鼻炎与鼻窦炎', note: 'IgE 介导鼻黏膜水肿致阵发喷嚏、清水涕与鼻塞；窦口阻塞继发感染引发颜面胀痛与脓涕。' },
        { name: '鼻出血 (Epistaxis)', note: '超过 90% 发生于前部 Kiesselbach 区，压迫鼻翼常可止血；后部蝶腭动脉出血多见于老年高血压患者。' }
      ],
      diagnostics: '前鼻镜与高清鼻内镜检查、鼻窦冠状位 CT（窦口鼻道复合体评估）。'
    },

    UBERON_0001706: {
      id: 'UBERON_0001706',
      nameZh: '鼻中隔',
      nameEn: 'Nasal septum',
      latin: 'Septum nasi',
      system: 'sensory',
      systemZh: '感觉器官与头颈',
      plates: ['male'],
      summary: '将鼻腔分隔为左右两半的中线骨-软骨隔板，维持外鼻背轮廓支撑并引导双侧对称层流呼吸。',
      location: '由前方的鼻中隔软骨、后上方的筛骨垂直板及后下方的犁骨共同拼合，表面双侧紧密被覆黏软骨膜。',
      metrics: [
        { label: '三大构成', value: '鼻中隔软骨 / 筛骨垂直板 / 犁骨' },
        { label: '易出血区', value: 'Little 区 (Kiesselbach 丛)' },
        { label: '软骨营养源', value: '双侧黏软骨膜弥散' },
        { label: '临床常见', value: '鼻中隔偏曲' }
      ],
      functions: [
        '支撑鼻背软骨结构并均匀分配双侧鼻腔气流阻力',
        '前下区丰富的血管吻合丛参与快速加温吸入冷空气'
      ],
      physiology: '鼻中隔软骨自身无血管，完全依赖双侧紧贴的黏软骨膜渗透营养；外伤形成鼻中隔血肿若未及时切开引流，数日内即可致软骨缺血坏死并塌陷成“鞍鼻”。',
      bloodSupply: 'Kiesselbach 丛汇聚蝶腭、筛前、腭大与上唇动脉终末支。',
      innervation: '筛前神经（CN V1）与鼻腭神经（CN V2）。',
      histology: '中央为透明软骨与薄骨板，双侧覆以黏软骨膜/黏骨膜及呼吸上皮。',
      relatedIds: ['UBERON_0000004', 'UBERON_0001728'],
      clinicalSummary: '鼻中隔前下部是临床最常见的鼻出血源头，显著偏曲可导致顽固性单侧鼻塞或反射性头痛。',
      pathologies: [
        { name: '鼻中隔偏曲', note: '发育不均或外伤所致，严重者阻碍窦口引流或引发反复鼻出血，可行黏膜下矫正术。' },
        { name: '鼻中隔穿孔', note: '见于外伤、长期鼻用血管收缩剂、可卡因滥用或肉芽肿性多血管炎，呼吸可闻哨鸣音。' }
      ],
      diagnostics: '前鼻镜、鼻内镜与鼻窦 CT。'
    },

    UBERON_0001728: {
      id: 'UBERON_0001728',
      nameZh: '鼻咽',
      nameEn: 'Nasopharynx',
      latin: 'Pars nasalis pharyngis (Nasopharynx)',
      system: 'sensory',
      systemZh: '感觉器官与头颈',
      plates: ['male'],
      summary: '咽腔最上部紧接后鼻孔的纯呼吸通道，侧壁有咽鼓管咽口调节中耳气压，顶后壁富含腺样体淋巴组织。',
      location: '上达颅底蝶骨体下方，下以软腭游离缘平面与口咽分界，前借后鼻孔通鼻腔。',
      metrics: [
        { label: '侧壁开口', value: '咽鼓管咽口 (通中耳)' },
        { label: '好发隐窝', value: '咽隐窝 (Rosenmüller 窝)' },
        { label: '免疫结构', value: '咽扁桃体 (腺样体)' },
        { label: '上皮类型', value: '假复层纤毛柱状上皮' }
      ],
      functions: [
        '连接鼻腔与口咽的纯气体通道；吞咽时软腭上抬封闭鼻咽防止食物反流入鼻',
        '借咽鼓管在吞咽/打哈欠时瞬间开放以平衡鼓室与外界大气压',
        '顶后壁腺样体构成 Waldeyer 咽淋巴环上部，参与儿童期上呼吸道免疫'
      ],
      physiology: '咽隐窝位于咽鼓管圆枕后上方，位置深在隐蔽且紧邻颅底破裂孔，是鼻咽癌最好发的解剖位点。',
      bloodSupply: '咽升动脉、上颌动脉分支与腭升动脉。',
      innervation: '三叉神经上颌支（CN V2）与舌咽神经（CN IX）。',
      histology: '假复层纤毛柱状上皮与黏膜下致密淋巴组织。',
      relatedIds: ['UBERON_0000004', 'UBERON_0000341', 'UBERON_0002372'],
      clinicalSummary: '单侧成人无明显诱因的分泌性中耳炎、回吸性涕中带血或无痛性颈深上淋巴结肿大，须高度警惕鼻咽癌。',
      pathologies: [
        { name: '鼻咽癌 (NPC)', note: '与 EB 病毒（EBV）密切相关，好发于咽隐窝，早期常表现为回吸涕血、单侧耳闷听力下降及颈部肿块。' },
        { name: '儿童腺样体肥大', note: '堵塞后鼻孔及咽鼓管口引起打鼾、张口呼吸、分泌性中耳炎及特征性“腺样体面容”。' }
      ],
      diagnostics: '电子鼻咽镜及活检、鼻咽部增强 MRI、血浆 EBV-DNA 定量检测。'
    },

    UBERON_0000167: {
      id: 'UBERON_0000167',
      nameZh: '口腔',
      nameEn: 'Oral cavity',
      latin: 'Cavitas oris',
      system: 'digestive',
      systemZh: '消化系统 / 头颈',
      plates: ['male'],
      summary: '消化道最前端入口，集机械咀嚼、唾液淀粉酶初消化、味觉品鉴、语言构音与辅助呼吸功能于一体。',
      location: '前起上下唇，后借咽峡通口咽，顶为硬腭与软腭，底为舌与口底肌群，内含牙列与三大唾液腺导管开口。',
      metrics: [
        { label: '恒牙总数', value: '32 颗' },
        { label: '正常口腔 pH', value: '6.5–7.2' },
        { label: '黏膜再生', value: '极快 (7–14 天)' },
        { label: '主要消化酶', value: '唾液 α-淀粉酶' }
      ],
      functions: [
        '牙齿切割研磨食物并与唾液混匀成易吞咽食团',
        '唾液淀粉酶启动淀粉水解，溶菌酶与分泌型 IgA 维持口腔抗菌微生态',
        '唇、齿、腭与舌精密协作产生元音与辅音清晰语音'
      ],
      physiology: '口腔黏膜下血管极丰富，舌下给药（如硝酸甘油）可直接经毛细血管入上腔静脉，避开肝脏首过代谢在 1–2 分钟内迅速起效。',
      bloodSupply: '颈外动脉分支：舌动脉、面动脉、上颌动脉（腭降、牙槽动脉）。',
      innervation: '三叉神经 V2/V3 司一般感觉；面神经与舌咽神经司味觉与唾液分泌；舌下神经司舌肌运动。',
      histology: '咀嚼区（牙龈、硬腭）覆角化/不全角化复层鳞状上皮；颊底区覆非角化复层鳞状上皮。',
      relatedIds: ['UBERON_0001723', 'UBERON_0001044', 'UBERON_0000341'],
      clinicalSummary: '口腔黏膜常反映全身营养、免疫与血液系统状态（如麻疹 Koplik 斑、念珠菌鹅口疮、口腔白斑）。',
      pathologies: [
        { name: '复发性阿弗他溃疡', note: '浅表痛性圆形溃疡伴红晕黄膜，多 1–2 周自愈；持续 >3 周不愈合溃疡需活检排除鳞癌。' },
        { name: '口腔鳞状细胞癌', note: '与长期吸烟、酗酒及嚼槟榔密切相关，好发于舌缘与口底。' }
      ],
      diagnostics: '口腔专科视诊触诊、局部组织活检、口腔颌面全景片/CBCT。'
    },

    UBERON_0001723: {
      id: 'UBERON_0001723',
      nameZh: '舌',
      nameEn: 'Tongue',
      latin: 'Lingua',
      system: 'sensory',
      systemZh: '感觉器官与头颈',
      plates: ['male'],
      summary: '口腔底高度灵活的立体交错肌性器官，表面密布味蕾乳头，承担味觉感知、咀嚼搅拌、启动吞咽与语言构音四大核心职责。',
      location: '附着于舌骨与下颌骨，借界沟分为前 2/3 舌体与后 1/3 舌根，由四对内在肌与四对外在肌组成。',
      metrics: [
        { label: '味蕾总数', value: '≈ 2,000–8,000 个' },
        { label: '五种基本味觉', value: '甜 / 咸 / 酸 / 苦 / 鲜' },
        { label: '运动支配', value: '舌下神经 (CN XII)' },
        { label: '感觉分界', value: '界沟 (前 2/3 vs 后 1/3)' }
      ],
      functions: [
        '内在肌改变舌形、外在肌（尤其颏舌肌）改变舌位，精准辅助构音与推食入咽',
        '菌状、叶状与轮廓乳头内的味蕾感受化学味觉分子并传至孤束核与岛叶味觉皮质',
        '睡眠期颏舌肌张力维持上气道通畅，防止舌后坠阻塞呼吸'
      ],
      physiology: '舌的多神经支配具有经典胚胎起源规律：前 2/3 一般感觉来自三叉神经舌神经（V3）、味觉来自面神经鼓索（VII）；后 1/3 一般感觉与味觉均来自舌咽神经（IX）；除腭舌肌（X）外全部舌肌由舌下神经（XII）支配。',
      bloodSupply: '左右舌动脉（颈外动脉分支）；舌深静脉在舌腹清晰可见。',
      innervation: 'CN V3、VII、IX、X 与 XII 五对脑神经精密协同。',
      histology: '纵、横、垂直三向交错骨骼肌束；舌背覆以丝状、菌状、叶状及轮廓乳头。',
      relatedIds: ['UBERON_0000167', 'UBERON_0000341', 'UBERON_0001736'],
      clinicalSummary: '伸舌偏斜方向是定位舌下神经损伤的经典神经科查体征：“舌尖偏向病灶侧”（健侧颏舌肌将舌推向患侧）。',
      pathologies: [
        { name: '舌下神经麻痹', note: '核下性损伤见同侧舌肌萎缩、肌束震颤及伸舌偏向患侧。' },
        { name: '阻塞性睡眠呼吸暂停 (OSA)', note: '睡眠期舌根及咽壁肌肉松弛后坠引发反复呼吸暂停与间歇低氧。' }
      ],
      diagnostics: '脑神经查体（伸舌力与偏斜）、电子喉镜、多导睡眠监测（OSA）。'
    },

    UBERON_0000341: {
      id: 'UBERON_0000341',
      nameZh: '咽喉',
      nameEn: 'Throat (Pharynx & Larynx)',
      latin: 'Pharynx et Larynx',
      system: 'respiratory',
      systemZh: '呼吸与消化交叉通道',
      plates: ['male'],
      summary: '呼吸与消化道的十字路口及人类发声器官所在地，涵盖口咽、喉咽与喉部声门结构，在毫秒级吞咽反射中精密切换通气与进食模式。',
      location: '居颈前深部，自软腭下方延伸至 C6 环状软骨下缘，前连气管、后续食管。',
      metrics: [
        { label: '解剖分区', value: '鼻咽 / 口咽 / 喉咽 / 喉' },
        { label: '发声结构', value: '真声带 (甲状/环状/杓状软骨)' },
        { label: '咽反射弧', value: '传入 CN IX / 传出 CN X' },
        { label: '声带运动神经', value: '喉返神经 (除环甲肌)' }
      ],
      functions: [
        '吞咽瞬间喉部上提、会厌下盖且真假声带严密闭合，防止食物误吸进入气管',
        '呼出气流振动紧张度精准调节的声带产生基音，经咽口鼻腔共鸣成语音',
        '咽缩肌依次收缩形成强力推进波将食团压入食管上口'
      ],
      physiology: '几乎全部喉内肌均由迷走神经的喉返神经支配（仅环甲肌由喉上神经外支支配），而喉上神经内支主导声门以上黏膜感觉以触发保护性咳嗽反射。',
      bloodSupply: '甲状腺上/下动脉发出的喉上、喉下动脉及咽升动脉。',
      innervation: '舌咽神经（CN IX）与迷走神经（CN X）构成咽丛及喉上下神经。',
      histology: '承受摩擦的口咽、喉咽及声带游离缘覆复层鳞状上皮；喉室其他部位覆纤毛呼吸上皮。',
      relatedIds: ['UBERON_0003126', 'UBERON_0001043', 'UBERON_0001728', 'UBERON_0002372'],
      clinicalSummary: '持续超过 2–4 周的声音嘶哑（尤其吸烟者）必须行电子喉镜排查声带息肉、喉返神经麻痹或喉癌。',
      pathologies: [
        { name: '急性会厌炎', note: '剧烈咽痛、流涎、声音含糊与吸气性呼吸困难，可突发窒息，属耳鼻喉科头号急症。' },
        { name: '声带麻痹', note: '单侧喉返神经受损致声嘶与饮水呛咳；双侧受损声带固定于旁正中位可致严重吸气性呼吸困难。' }
      ],
      diagnostics: '电子鼻咽喉镜及频闪喉镜、颈部增强 CT。'
    },

    UBERON_0001044: {
      id: 'UBERON_0001044',
      nameZh: '唾液腺',
      nameEn: 'Saliva-secreting gland',
      latin: 'Glandulae salivariae',
      system: 'digestive',
      systemZh: '消化系统 / 头颈',
      plates: ['male'],
      summary: '由腮腺、下颌下腺、舌下腺三对大唾液腺及数百个小唾液腺构成的外分泌腺群，每日分泌 1–1.5 L 唾液维持口腔润泽、消化与防龋免疫。',
      location: '分布于面颊耳前区、下颌体深面、口底黏膜下及口腔各壁黏膜下层。',
      metrics: [
        { label: '日分泌总量', value: '1.0–1.5 L / 日' },
        { label: '静息主要来源', value: '下颌下腺 (≈70%)' },
        { label: '刺激主要来源', value: '腮腺 (≈50%)' },
        { label: '渗透压特征', value: '低渗 (富 K⁺ / HCO₃⁻)' }
      ],
      functions: [
        '润滑食团助咀嚼吞咽与流利构音；溶解味觉分子激活味蕾',
        '唾液 α-淀粉酶启动淀粉分解；碳酸氢盐缓冲细菌产酸预防龋齿',
        '溶菌酶、乳铁蛋白与分泌型 IgA 构筑口腔抗菌抗病毒防线'
      ],
      physiology: '唾液腺分泌高度依赖自主神经反射：副交感刺激产生大量稀薄水样唾液，交感刺激则产生少量富含蛋白的黏稠唾液（紧张时“口干舌燥”）。',
      bloodSupply: '颈外动脉各邻近分支（颞浅动脉、面动脉、舌动脉）。',
      innervation: '腮腺由舌咽神经（CN IX）经耳神经节支配；下颌下腺与舌下腺由面神经（CN VII）经下颌下神经节支配。',
      histology: '分浆液性腺泡（腮腺纯浆液）、黏液性腺泡与混合腺泡，闰管与纹状管修饰离子成分使终唾液呈低渗。',
      relatedIds: ['UBERON_0001831', 'UBERON_0001736', 'UBERON_0000167'],
      clinicalSummary: '口干症常见于干燥综合征、头颈放疗后或抗胆碱能药物副作用，易继发猛性龋与口腔念珠菌感染。',
      pathologies: [
        { name: '干燥综合征 (Sjögren 综合征)', note: '自身免疫淋巴细胞浸润唾液腺与泪腺，表现为顽固口干、眼干及抗 SSA/SSB 抗体阳性。' },
        { name: '涎石病', note: '结石阻塞导管致进食时腺体痛性肿大，80% 以上发生于分泌黏稠且导管上行的下颌下腺。' }
      ],
      diagnostics: '唾液腺超声、唾液流率测定、唇腺活检（干燥综合征）。'
    },

    UBERON_0001831: {
      id: 'UBERON_0001831',
      nameZh: '腮腺',
      nameEn: 'Parotid gland',
      latin: 'Glandula parotidea',
      system: 'digestive',
      systemZh: '消化系统 / 头颈',
      plates: ['male'],
      summary: '三对大唾液腺中体积最大的纯浆液性腺体，富含 α-淀粉酶，其浅深两叶之间穿行着支配全部面部表情肌的面神经主干与分支。',
      location: '居外耳道前下方、下颌支后外侧的腮腺床内；腮腺导管（Stensen 管）向前穿颊肌开口于上颌第二磨牙相对的颊黏膜。',
      metrics: [
        { label: '单侧重量', value: '15–30 g (最大)' },
        { label: '分泌性质', value: '纯浆液性 (富淀粉酶)' },
        { label: '导管开口', value: '上颌第 2 磨牙颊黏膜' },
        { label: '穿行关键神经', value: '面神经 (CN VII) 五大支' }
      ],
      functions: [
        '在进食刺激时大量分泌富含淀粉酶的稀薄浆液唾液',
        '辅助冲洗口腔食物残渣并中和酸性代谢物'
      ],
      physiology: '面神经穿行腮腺实质但不支配腮腺分泌；真正的副交感促分泌纤维源自舌咽神经（CN IX），经岩小神经于耳神经节换元后借耳颞神经入腺体。',
      bloodSupply: '颈外动脉末端（穿行腺体深部）及颞浅动脉分支。',
      innervation: '副交感分泌支配来自 CN IX；外包致密腮腺筋膜受耳大神经支配，故急性腮腺炎肿胀时疼痛剧烈。',
      histology: '纯浆液性腺泡，间质内随年龄增长含较多脂肪细胞与腺内淋巴结。',
      relatedIds: ['UBERON_0001044', 'UBERON_0001736', 'UBERON_0000167'],
      clinicalSummary: '腮腺区肿物约 80% 为良性（多形性腺瘤最常见），手术核心挑战是精细解剖保护面神经防止面瘫。',
      pathologies: [
        { name: '流行性腮腺炎 (Mumps)', note: '副黏病毒感染致双侧或单侧耳垂为中心肿痛，青春期后男性可并发睾丸炎。' },
        { name: '腮腺多形性腺瘤', note: '无痛缓增肿块，包膜不完整易复发；若伴面神经麻痹常高度提示恶性（黏液表皮样癌/腺样囊性癌）。' }
      ],
      diagnostics: '高分辨腮腺超声、增强 MRI（评估深浅叶及与面神经关系）、细针穿刺细胞学（FNA）。'
    },

    UBERON_0001736: {
      id: 'UBERON_0001736',
      nameZh: '下颌下腺',
      nameEn: 'Submandibular gland',
      latin: 'Glandula submandibularis',
      system: 'digestive',
      systemZh: '消化系统 / 头颈',
      plates: ['male'],
      summary: '位于下颌下三角的浆液-黏液混合性大唾液腺，贡献静息状态下约 70% 的日常唾液分泌，是维持口腔全天候湿润的主力。',
      location: '绕下颌舌骨肌后缘分为浅深两部，导管（Wharton 管）沿口底向前上行开口于舌系带两侧舌下肉阜。',
      metrics: [
        { label: '单侧重量', value: '7–15 g' },
        { label: '静息唾液占比', value: '≈ 65–70%' },
        { label: '导管开口', value: '舌下肉阜 (Wharton 管)' },
        { label: '涎石占比', value: '≈ 80–85% 全部涎石' }
      ],
      functions: [
        '持续分泌富含黏蛋白与浆液酶的混合唾液，在非进食期保护口腔黏膜与牙齿',
        '进食时协同腮腺快速提升唾液流量'
      ],
      physiology: '因下颌下腺分泌液较碱性、含钙及黏蛋白较高，且 Wharton 管细长并逆重力向上绕行，极易发生钙盐沉积形成涎石。',
      bloodSupply: '面动脉（穿行腺体深沟）与舌下动脉分支。',
      innervation: '面神经（CN VII）经鼓索与舌神经至下颌下神经节换元支配分泌。',
      histology: '以浆液性腺泡为主的混合腺，黏液腺泡末端常戴“浆液半月”帽。',
      relatedIds: ['UBERON_0001044', 'UBERON_0001831', 'UBERON_0001723'],
      clinicalSummary: '进食酸味食物时下颌下区突发胀痛肿大、餐后渐消（“进食综合征”）是下颌下腺导管结石的典型病史。',
      pathologies: [
        { name: '下颌下腺涎石与慢性腺炎', note: '导管结石阻塞致反复肿痛与继发细菌感染，口底双合诊常可直接触及硬结。' }
      ],
      diagnostics: '口底超声、颌面 CT（钙化结石高敏）与涎腺内镜微创取石。'
    },

    // ==================== IMMUNE & HEMATOPOIETIC ====================
    UBERON_0002106: {
      id: 'UBERON_0002106',
      nameZh: '脾脏',
      nameEn: 'Spleen',
      latin: 'Splen (Lien)',
      system: 'lymphatic',
      systemZh: '淋巴与免疫系统',
      plates: ['male'],
      summary: '人体最大的外周淋巴器官与血液滤过中枢，红髓清除衰老变形红细胞并储存血小板，白髓则对血源性病原体发起快速适应性免疫应答。',
      location: '居左上腹左季肋区深部，平第 9–11 肋深面，紧贴胃底后外侧与胰尾；正常仰卧位左肋弓下不可触及。',
      metrics: [
        { label: '成人重量/长度', value: '150–200 g / 10–12 cm' },
        { label: '红髓 / 白髓', value: '滤血溶红 / 免疫应答' },
        { label: '血小板储备', value: '≈ 全身 30% 血小板' },
        { label: '血流量', value: '≈ 250–300 mL/min' }
      ],
      functions: [
        '红髓脾索巨噬细胞严格质检红细胞变形力，清除衰老红细胞并回收铁质，剔除胞内包涵体（Howell-Jolly 小体）',
        '白髓（动脉周围淋巴鞘 T 区与淋巴滤泡 B 区）快速清除包膜细菌并产生调理抗体',
        '储备约 1/3 循环血小板及单核细胞，在急性失血或损伤时动员入血'
      ],
      physiology: '红髓的开放式微循环迫使红细胞挤过内皮细胞间极狭窄缝隙，丧失柔韧性的衰老红细胞或球形/镰状红细胞即被滞留吞噬。',
      bloodSupply: '迂曲粗大的脾动脉（腹腔干最大分支）；脾静脉与肠系膜上静脉汇合成门静脉。',
      innervation: '腹腔神经丛交感纤维支配脾血管舒缩。',
      histology: '薄纤维被膜伸入小梁，实质清晰分为富含淋巴细胞的白髓（动脉周围淋巴鞘 + 边缘区）与充满血窦的红髓。',
      relatedIds: ['UBERON_0000029', 'UBERON_0002371', 'UBERON_0002107', 'UBERON_0001264'],
      clinicalSummary: '脾脏是腹部钝性外伤最易破裂引起腹腔大出血的实质器官；脾切除后患者对荚膜菌暴发感染极度易感。',
      pathologies: [
        { name: '外伤性脾破裂', note: '左下胸肋骨骨折常伴发，表现为失血性休克与左肩牵涉痛（Kehr 征），血流动力学不稳需急诊手术或介入栓塞。' },
        { name: '脾切除后凶险性感染 (OPSI)', note: '无脾者外周血涂片见 Howell-Jolly 小体，须规范接种肺炎链球菌、脑膜炎奈瑟菌与流感嗜血杆菌疫苗。' }
      ],
      diagnostics: '腹部床旁超声（FAST 排查腹腔积血）、增强 CT、外周血涂片。'
    },

    UBERON_0000029: {
      id: 'UBERON_0000029',
      nameZh: '淋巴结',
      nameEn: 'Lymph node',
      latin: 'Nodus lymphoideus',
      system: 'lymphatic',
      systemZh: '淋巴与免疫系统',
      plates: ['male'],
      summary: '沿全身淋巴管串珠状分布的豆形次级免疫器官，充当组织液滤网与抗原呈递“指挥所”，高效启动 T 细胞与 B 细胞适应性免疫应答。',
      location: '全身约 400–600 枚，集中分布于颈部、腋窝、纵隔、肺门、肠系膜、腹膜后及腹股沟等引流要冲。',
      metrics: [
        { label: '全身总数', value: '≈ 450–600 枚' },
        { label: '正常短径', value: '< 1.0 cm (柔软可动)' },
        { label: '免疫分区', value: '皮质 (B) / 副皮质 (T) / 髓质' },
        { label: '关键微血管', value: '高内皮微静脉 (HEV)' }
      ],
      functions: [
        '滤过引流自外周组织间隙的淋巴液，清除微生物、碎屑与异常细胞',
        '树突状细胞将外周捕获的抗原呈递给副皮质区幼稚 T 细胞与生发中心 B 细胞',
        '生发中心完成抗体亲和力成熟、类别转换及长寿浆细胞与记忆细胞分化'
      ],
      physiology: '循环中的幼稚淋巴细胞经高内皮微静脉（HEV）持续归巢进入淋巴结巡检，若未遇匹配抗原，数小时后经输出淋巴管与胸导管重返血液继续全身巡逻。',
      bloodSupply: '经淋巴结门入内的微动脉分支形成皮质毛细血管网与特化高内皮微静脉。',
      innervation: '交感去甲肾上腺素能纤维分布于包膜与副皮质区，参与神经-免疫互作调节。',
      histology: '外被胶原包膜与被膜下窦，皮质含 B 细胞淋巴滤泡（生发中心），副皮质为 T 细胞区，髓质为浆细胞丰富的髓索与髓窦。',
      relatedIds: ['UBERON_0002106', 'UBERON_0002372', 'UBERON_0002371', 'CL_0000738'],
      clinicalSummary: '淋巴结肿大的质地、压痛与活动度是临床鉴别良性反应性增生、淋巴瘤与恶性肿瘤转移的重要线索。',
      pathologies: [
        { name: '恶性肿瘤淋巴结转移', note: '典型呈无痛性、质硬、融合固定肿大（如左锁骨上 Virchow 淋巴结常提示胃肠道恶性肿瘤转移）。' },
        { name: '淋巴瘤（霍奇金 / 非霍奇金）', note: '无痛性进行性淋巴结肿大伴 B 症状（发热、盗汗、体重下降），需完整切除淋巴结活检确诊。' }
      ],
      diagnostics: '高频超声（观察皮髓质分界与淋巴门血流）、PET-CT 分期、切除活检及免疫组化/流式细胞术。'
    },

    UBERON_0002372: {
      id: 'UBERON_0002372',
      nameZh: '扁桃体',
      nameEn: 'Tonsil',
      latin: 'Tonsilla (Palatina / Pharyngea / Lingualis)',
      system: 'lymphatic',
      systemZh: '淋巴与免疫系统',
      plates: ['male'],
      summary: '环绕口咽与鼻咽入口构筑 Waldeyer 咽淋巴环的黏膜免疫前哨组织，直接暴露于吸入与摄入抗原以在儿童期建立呼吸道/消化道局部免疫记忆。',
      location: '腭扁桃体居口咽两侧腭舌弓与腭咽弓间的扁桃体窝内；另含鼻咽顶的咽扁桃体（腺样体）及舌根部的舌扁桃体。',
      metrics: [
        { label: '解剖环带', value: 'Waldeyer 咽淋巴环' },
        { label: '发育高峰', value: '4–10 岁 (青春期后萎缩)' },
        { label: '表面特征', value: '10–20 条深隐窝' },
        { label: '主要抗体', value: '分泌型 IgA / IgG' }
      ],
      functions: [
        '深隐窝极大扩展抗原采样面积，迅速诱导针对经口/经鼻病原体的体液与细胞免疫',
        '作为上呼吸消化道第一道免疫警戒线，产生大量抗原特异性 B 细胞'
      ],
      physiology: '扁桃体没有输入淋巴管，直接通过表面隐窝的微皱褶上皮捕获外界病原体，因此儿童期反复上呼吸道接触常表现为生理性肥大。',
      bloodSupply: '面动脉扁桃体支、咽升动脉、舌背动脉及腭降动脉（五源丰富血供，术后需严密止血）。',
      innervation: '舌咽神经（CN IX）与上颌神经腭支（炎症可经 CN IX 鼓室支引起耳部牵涉痛）。',
      histology: '表面覆复层鳞状上皮内陷成隐窝，实质满布带活跃生发中心的 B 细胞淋巴滤泡。',
      relatedIds: ['UBERON_0000341', 'UBERON_0001728', 'UBERON_0000029'],
      clinicalSummary: 'A 组 β-溶血性链球菌（GAS）急性化脓性扁桃体炎若未规范抗菌治疗，可能诱发风湿热或链球菌感染后肾小球肾炎。',
      pathologies: [
        { name: '急性化脓性扁桃体炎', note: '高热、剧烈咽痛、扁桃体充血肿大伴黄白色脓性渗出与颈淋巴结压痛（Centor 评分评估）。' },
        { name: '扁桃体周围脓肿', note: '单侧剧痛、张口受限、悬雍垂向健侧移位，需穿刺抽脓或切开引流。' }
      ],
      diagnostics: '咽拭子快速链球菌抗原检测/培养、口咽视诊分级（Brodsky I–IV 度）。'
    },

    UBERON_0002371: {
      id: 'UBERON_0002371',
      nameZh: '骨髓',
      nameEn: 'Bone marrow',
      latin: 'Medulla ossium',
      system: 'hematologic',
      systemZh: '血液与造血系统',
      plates: ['male'],
      summary: '藏于骨松质网眼与长骨髓腔内的高度活跃造血器官，依靠造血干细胞终生每日生产数千亿个红细胞、白细胞与血小板，同时是 B 细胞成熟基地。',
      location: '成人造血红骨髓主要集中于中轴骨（胸骨、肋骨、椎体、髂骨、颅骨）及股骨/肱骨近端；四肢长骨干随年龄转为含脂黄骨髓。',
      metrics: [
        { label: '占体重比例', value: '≈ 4–5% (约 2.5–3 kg)' },
        { label: '日产血细胞', value: '≈ 2–5 × 10¹¹ 个' },
        { label: '粒红比 (M:E)', value: '正常 2:1 – 4:1' },
        { label: '穿刺首选位', value: '髂后上棘' }
      ],
      functions: [
        '多能造血干细胞（HSC）自我更新并向髓系（红细胞、粒细胞、单核、巨核）与淋系分化',
        '支持 B 淋巴细胞完成受体基因重排与阴性选择成熟，并长期庇护分泌抗体的长寿浆细胞',
        '严重贫血或失血时，黄骨髓可重新转化为活跃红骨髓实现代偿性造血'
      ],
      physiology: '造血微环境（骨内膜微龛与血管周微龛）通过 CXCL12、SCF、EPO、TPO 与 G-CSF 等因子精细平衡造血干细胞静息、增殖与释放入血窦的速率。',
      bloodSupply: '骨滋养动脉分支进入髓腔形成宽大、具孔隙的薄壁血窦网，成熟血细胞经内皮孔隙迁入循环。',
      innervation: '交感神经纤维伴血管入髓，调控造血干细胞昼夜节律性动员。',
      histology: '网状结缔组织支架托举各阶段造血细胞岛（幼红细胞岛、巨核细胞）与脂肪细胞，成人造血细胞占比约（100 − 年龄）%。',
      relatedIds: ['UBERON_00024818', 'UBERON_0000178', 'CL_0000738', 'UBERON_0002106'],
      clinicalSummary: '骨髓穿刺与活检是诊断白血病、骨髓增生异常综合征、再生障碍性贫血与多发性骨髓瘤的基石检查。',
      pathologies: [
        { name: '急性白血病 (AML / ALL)', note: '克隆性原始造血细胞恶性停滞增殖取代正常造血，表现为贫血、感染发热与血小板减少性出血。' },
        { name: '多发性骨髓瘤', note: '骨髓克隆性浆细胞异常增生，经典呈 CRAB 征（高钙、肾损、贫血、溶骨性骨病变）。' }
      ],
      diagnostics: '髂后上棘骨髓穿刺涂片、骨髓活检病理、流式细胞免疫分型、染色体核型与二代基因测序。'
    },

    CL_0000738: {
      id: 'CL_0000738',
      nameZh: '白细胞 (循环免疫细胞)',
      nameEn: 'Leukocyte',
      latin: 'Leucocytus',
      system: 'lymphatic',
      systemZh: '淋巴与免疫系统',
      plates: ['male'],
      summary: '血液与淋巴系统中执行先天与适应性免疫防御的有核细胞总称，涵盖中性粒细胞、淋巴细胞（T/B/NK）、单核细胞、嗜酸性与嗜碱性粒细胞。',
      location: '源于骨髓造血干细胞，随循环血流巡逻全身并经血管内皮黏附游出至感染或炎症组织发挥效应。',
      metrics: [
        { label: '正常计数', value: '4.0–10.0 × 10⁹ / L' },
        { label: '中性粒细胞', value: '50–70% (细菌首防)' },
        { label: '淋巴细胞', value: '20–40% (适应免疫)' },
        { label: '单核细胞', value: '3–8% (吞噬呈递)' }
      ],
      functions: [
        '粒细胞与单核细胞迅速趋化至感染灶吞噬杀菌并释放炎症介质',
        'T 细胞与 B 细胞识别特异抗原，执行细胞杀伤、体液抗体中和与长期免疫记忆',
        'NK 细胞无需预先致敏即可清除病毒感染细胞与肿瘤细胞'
      ],
      physiology: '外周血白细胞响应趋化因子梯度，经选择素“滚动”、整合素“牢固黏附”及跨内皮“游出”三步级联迅速抵达受损组织。',
      bloodSupply: '依托全身心血管循环网络分布并经高内皮微静脉出入淋巴器官。',
      innervation: '表达肾上腺素能与胆碱能受体，受神经-内分泌应激（如皮质醇与去甲肾上腺素）调控动员与分布。',
      histology: '按胞质颗粒与核形态分为多叶核粒细胞与单核无颗粒细胞（淋巴/单核细胞）。',
      relatedIds: ['UBERON_0000178', 'CL_0000084', 'CL_0000236', 'CL_0000623', 'CL_0000576', 'CL_0000233'],
      clinicalSummary: '血常规白细胞总数及分类计数是临床鉴别细菌感染、病毒感染、过敏与血液肿瘤最基础且高频的指标。',
      pathologies: [
        { name: '中性粒细胞缺乏伴发热', note: '化疗或骨髓抑制致绝对中性粒细胞 <0.5 × 10⁹/L，极易发生致命性脓毒症，属内科急症。' },
        { name: '类白血病反应 vs 白血病', note: '严重感染可致白细胞显著升高伴核左移，需借助形态学与克隆性检测鉴别恶性白血病。' }
      ],
      diagnostics: '全血细胞计数及五分类（CBC-diff）、外周血涂片人工镜检、外周血流式细胞术。'
    },

    UBERON_0000178: {
      id: 'UBERON_0000178',
      nameZh: '血液',
      nameEn: 'Blood',
      latin: 'Sanguis',
      system: 'hematologic',
      systemZh: '血液与造血系统',
      plates: ['male'],
      aliasOf: 'CL_0000738',
      summary: '循环于心脏与血管内的特化液态结缔组织，由 55% 血浆与 45% 有形成分（红细胞、白细胞、血小板）构成，维系氧气运输、营养分配、止血与内环境稳态。',
      location: '密闭循环于体循环与肺循环血管床内，总血量约占成人体重的 7–8%。',
      metrics: [
        { label: '成人总血量', value: '≈ 4.5–5.5 L (70 mL/kg)' },
        { label: '血浆 / 血细胞比', value: '≈ 55% / 45% (Hct)' },
        { label: '动脉血 pH', value: '7.35–7.45' },
        { label: '红细胞寿命', value: '≈ 120 天' }
      ],
      functions: [
        '红细胞血红蛋白高效结合并输送氧气至组织，同时经碳酸氢盐缓冲体系运送 CO₂',
        '血浆输送葡萄糖、脂蛋白、激素与代谢废物，白蛋白维持血浆胶体渗透压',
        '血小板与凝血级联瀑布在血管受损瞬间形成止血栓防止失血，纤溶系统随后再通血管'
      ],
      physiology: '静息时全身血液每约 60 秒完成一次完整体循环；血浆渗透压精确稳定于 280–295 mOsm/kg 以保护红细胞及脑细胞体积。',
      bloodSupply: '由心脏节律泵送经动静脉与毛细血管网络灌注全身每个器官。',
      innervation: '非神经组织，其分配与成分受自主神经与内分泌系统精密调节。',
      histology: '无核双凹圆盘状红细胞、多种有核白细胞与巨核细胞胞质碎片血小板悬浮于淡黄色血浆中。',
      relatedIds: ['CL_0000738', 'UBERON_0001981', 'UBERON_0002371', 'UBERON_0000948'],
      clinicalSummary: '贫血、凝血功能障碍、失血性休克与脓毒症均可通过血液学与血气生化指标快速评估。',
      pathologies: [
        { name: '贫血综合征', note: '按平均红细胞体积（MCV）分为小细胞（缺铁/地贫）、正细胞（失血/慢性病）与大细胞性（B12/叶酸缺乏）。' },
        { name: '弥散性血管内凝血 (DIC)', note: '全身微血栓广泛形成消耗血小板与凝血因子，继发严重出血与多器官衰竭。' }
      ],
      diagnostics: '全血细胞计数（CBC）、凝血四项（PT/APTT/FIB/D-dimer）、动脉血气分析与血培养。'
    },

    UBERON_0001981: {
      id: 'UBERON_0001981',
      nameZh: '血管',
      nameEn: 'Blood vessel',
      latin: 'Vas sanguineum',
      system: 'cardiovascular',
      systemZh: '心血管系统',
      plates: ['male'],
      aliasOf: 'CL_0000738',
      summary: '由动脉、小动脉、毛细血管网与静脉组成的密闭管道网络，总长度近十万公里，通过内皮与平滑肌动态调节血流分布与血压。',
      location: '遍布除角膜、晶状体、表皮与透明软骨外的全身所有器官与组织。',
      metrics: [
        { label: '全身血管总长', value: '≈ 100,000 km' },
        { label: '静脉容血占比', value: '≈ 60–65% (容量血管)' },
        { label: '阻力核心', value: '微动脉 (调血压主阀)' },
        { label: '交换界面', value: '毛细血管 (单层内皮)' }
      ],
      functions: [
        '弹性大动脉缓冲心搏脉压，肌性小动脉精准调控各器官灌注压与外周阻力',
        '毛细血管床依据 Starling 静水压与胶体渗透压平衡完成水、氧气与营养物质交换',
        '静脉系统借助单向瓣膜与骨骼肌泵将血液在低压下回输右心'
      ],
      physiology: '血管内皮并非惰性衬里，而是人体最大的内分泌与旁分泌器官，持续分泌一氧化氮（NO）、前列环素抗栓舒血管，维持抗凝表面平衡。',
      bloodSupply: '大中血管外膜及中膜外层由滋养血管供应；毛细血管直接扩散营养。',
      innervation: '交感缩血管纤维（α1 受体）广泛支配小动脉与静脉平滑肌。',
      histology: '除毛细血管外均由内膜（内皮）、中膜（平滑肌与弹性纤维）及外膜（结缔组织）三层构成。',
      relatedIds: ['UBERON_0001637', 'UBERON_0000947', 'UBERON_0000948', 'UBERON_0000178'],
      clinicalSummary: '内皮功能障碍是高血压、动脉粥样硬化、深静脉血栓与糖尿病微血管病变的共同病理起点。',
      pathologies: [
        { name: '下肢深静脉血栓 (DVT)', note: 'Virchow 三要素（血流淤滞、高凝、内皮损伤）诱发，表现为单侧下肢肿胀压痛，脱落可致肺栓塞。' },
        { name: '系统性血管炎', note: '按受累管径分大（巨细胞动脉炎）、中（结节性多动脉炎）与小血管炎（ANCA 相关血管炎）。' }
      ],
      diagnostics: '血管多普勒超声、CTA/MRA、数字减影血管造影（DSA）。'
    },

    UBERON_0001637: {
      id: 'UBERON_0001637',
      nameZh: '动脉',
      nameEn: 'Artery',
      latin: 'Arteria',
      system: 'cardiovascular',
      systemZh: '心血管系统',
      plates: ['male'],
      aliasOf: 'CL_0000738',
      summary: '将血液从心脏高速高压输送至全身毛细血管床的厚壁弹性/肌性管道，其中微动脉口径的微小变化直接决定体循环动脉血压。',
      location: '多与伴行静脉及神经组成血管神经束深行于骨骼与肌肉保护层下，浅表搏动点（桡、颈、股、足背动脉）用于临床脉诊与穿刺。',
      metrics: [
        { label: '体循环正常压', value: '< 120 / 80 mmHg' },
        { label: '三大类型', value: '弹性 / 肌性 / 微动脉' },
        { label: '内皮舒张因子', value: '一氧化氮 (NO)' },
        { label: '阻力定律', value: 'R ∝ 1 / r⁴ (Poiseuille)' }
      ],
      functions: [
        '承受左心室高压射血并将血流精准分配至代谢需求最高的器官',
        '小动脉平滑肌肌源性张力与交感调控共同稳定平均动脉压',
        '在组织局部缺氧或代谢产物堆积时迅速反应性充血扩张'
      ],
      physiology: '依据 Poiseuille 定律，微动脉半径缩小 20% 即可使局部血流阻力倍增以上，这使得机体能在数秒内将运动肌群血流量提高十余倍。',
      bloodSupply: '内层靠管腔富氧血直接渗透，大型动脉外层由滋养血管供应。',
      innervation: '交感去甲肾上腺素能纤维维持基础缩血管张力。',
      histology: '厚实的中膜平滑肌与明显的内、外弹性膜板，管腔在切片中保持圆形不易塌陷。',
      relatedIds: ['UBERON_0000947', 'UBERON_0001621', 'UBERON_0001981'],
      clinicalSummary: '高血压与动脉粥样硬化斑块狭窄/破裂是心脑血管与外周动脉疾病的共同核心机制。',
      pathologies: [
        { name: '外周动脉疾病 (PAD)', note: '下肢动脉粥样硬化致间歇性跛行（行走小腿痛、休息缓解）、足背动脉减弱及踝肱指数（ABI）<0.9。' },
        { name: '原发性高血压', note: '长期外周微动脉阻力增高与重构，持续损伤心、脑、肾、眼底四大靶器官。' }
      ],
      diagnostics: '诊室与动态血压监测、踝肱指数（ABI）、动脉多普勒超声与 CTA。'
    },

    CL_0000084: {
      id: 'CL_0000084',
      nameZh: 'T 淋巴细胞',
      nameEn: 'T cell',
      latin: 'Lymphocytus T',
      system: 'lymphatic',
      systemZh: '淋巴与免疫系统',
      plates: ['male'],
      aliasOf: 'CL_0000738',
      summary: '在胸腺发育成熟的适应性细胞免疫核心细胞，借助 T 细胞受体（TCR）识别 MHC 呈递的抗原肽，统筹免疫应答并直接杀伤靶细胞。',
      location: '胸腺成熟后定居于淋巴结副皮质区与脾动脉周围淋巴鞘，并持续在血液与外周组织间循环巡逻。',
      metrics: [
        { label: '占外周淋巴细胞', value: '60–80%' },
        { label: '核心标志', value: 'CD3⁺ (CD4⁺ / CD8⁺)' },
        { label: 'CD4/CD8 正常比', value: '1.5–2.0' },
        { label: '抗原识别限制', value: 'MHC-I / MHC-II 限制性' }
      ],
      functions: [
        'CD4⁺ 辅助 T 细胞（Th1/Th2/Th17/Tfh）分泌细胞因子激活巨噬细胞、协助 B 细胞抗体类别转换并支援 CD8⁺ T 细胞',
        'CD8⁺ 细胞毒性 T 细胞识别 MHC-I 呈递的胞内病毒或肿瘤肽，经穿孔素/颗粒酶诱导靶细胞凋亡',
        '调节性 T 细胞（Treg, FOXP3⁺）抑制过度免疫反应，维持自身免疫耐受'
      ],
      physiology: 'T 细胞激活需要“双信号”机制：信号 1 为 TCR-抗原肽-MHC 特异性识别，信号 2 为 CD28-B7 共刺激；PD-1 与 CTLA-4 为抑制性免疫检查点，是现代肿瘤免疫治疗的突破口。',
      bloodSupply: '随血液与淋巴循环全身巡检。',
      innervation: '表达神经递质受体，受自主神经应激信号调节迁移。',
      histology: '圆形小淋巴细胞，核大深染、胞质极少呈天蓝色边缘，电镜及免疫标志（CD3）精确区分。',
      relatedIds: ['CL_0000738', 'CL_0000236', 'CL_0000623', 'UBERON_0000029'],
      clinicalSummary: 'HIV 特异性感染破坏 CD4⁺ T 细胞致获得性免疫缺陷；CAR-T 与免疫检查点抑制剂则赋能 T 细胞精准抗肿瘤。',
      pathologies: [
        { name: 'HIV 感染与艾滋病 (AIDS)', note: 'CD4⁺ T 细胞进行性耗竭（<200/μL）致机会性感染（肺孢子菌肺炎等）与卡波西肉瘤。' },
        { name: '自身免疫病 / 移植排斥', note: '自身反应性 T 细胞逃逸耐受或同种异体移植物被 CD8⁺/CD4⁺ T 细胞攻击。' }
      ],
      diagnostics: '外周血淋巴细胞亚群流式分析（CD3/CD4/CD8 绝对计数）。'
    },

    CL_0000236: {
      id: 'CL_0000236',
      nameZh: 'B 淋巴细胞',
      nameEn: 'B cell',
      latin: 'Lymphocytus B',
      system: 'lymphatic',
      systemZh: '淋巴与免疫系统',
      plates: ['male'],
      aliasOf: 'CL_0000738',
      summary: '在骨髓发育成熟的体液免疫执行细胞，通过表面免疫球蛋白受体直接识别天然抗原，分化为浆细胞分泌高亲和力抗体并形成长期免疫记忆。',
      location: '骨髓成熟后主要分布于淋巴结皮质滤泡、脾脏白髓滤泡与黏膜相关淋巴组织。',
      metrics: [
        { label: '占外周淋巴细胞', value: '10–20%' },
        { label: '核心表面标志', value: 'CD19⁺ / CD20⁺ / BCR' },
        { label: '五类抗体', value: 'IgG / IgA / IgM / IgE / IgD' },
        { label: '效应终末细胞', value: '浆细胞 (分泌数千抗体/秒)' }
      ],
      functions: [
        '分化为浆细胞分泌特异性抗体，实现毒素/病毒中和、病原体调理吞噬与补体经典途径激活',
        '作为高效专职抗原呈递细胞（MHC-II）向 CD4⁺ T 细胞呈递捕获的抗原',
        '生发中心经体细胞高频突变与亲和力成熟生成长寿记忆 B 细胞，奠定疫苗长期保护基础'
      ],
      physiology: '初次免疫应答先产生五聚体 IgM，随后在滤泡辅助 T 细胞（CD40L-CD40 信号）协同下切换为高亲和力 IgG 或黏膜 IgA；再次遇相同抗原时记忆 B 细胞迅速爆发应答。',
      bloodSupply: '经循环系统与淋巴管道往返于各次级淋巴器官。',
      innervation: '受局部免疫微环境与细胞因子（BAFF、IL-4、IL-21）严密调控。',
      histology: '静息时与 T 细胞形态相近；活化分化为浆细胞后呈偏心“车轮状”染色质核与丰富粗面内质网。',
      relatedIds: ['CL_0000738', 'CL_0000084', 'UBERON_0000029', 'UBERON_0002371'],
      clinicalSummary: '针对 CD20 的单克隆抗体（利妥昔单抗）已广泛用于 B 细胞淋巴瘤与多种自身免疫病的精准靶向清除治疗。',
      pathologies: [
        { name: '弥漫大 B 细胞淋巴瘤 / 慢淋 (CLL)', note: '成人最常见的 B 细胞系血液肿瘤，流式可见单一轻链限制性克隆增殖。' },
        { name: '自身抗体介导疾病', note: '系统性红斑狼疮（抗 dsDNA）、重症肌无力（抗 AChR）与类风湿关节炎等。' }
      ],
      diagnostics: '血清免疫球蛋白定量（IgG/A/M）、血清蛋白电泳（SPEP）、CD19/CD20 流式细胞分析。'
    },

    CL_0000623: {
      id: 'CL_0000623',
      nameZh: '自然杀伤细胞 (NK 细胞)',
      nameEn: 'Natural killer cell',
      latin: 'Cellula NK',
      system: 'lymphatic',
      systemZh: '淋巴与免疫系统',
      plates: ['male'],
      aliasOf: 'CL_0000738',
      summary: '无需预先抗原致敏即可在数小时内迅速识别并裂解病毒感染细胞与肿瘤细胞的先天淋巴样杀伤细胞，以“自我缺失”机制弥补 T 细胞免疫盲区。',
      location: '循环于外周血并富集于肝脏、脾脏、肺脏及妊娠期子宫蜕膜组织。',
      metrics: [
        { label: '占外周淋巴细胞', value: '5–15%' },
        { label: '典型表面标志', value: 'CD3⁻ CD56⁺ CD16⁺' },
        { label: '杀伤机制', value: '穿孔素 / 颗粒酶 / ADCC' },
        { label: '核心细胞因子', value: 'IFN-γ / TNF-α' }
      ],
      functions: [
        '通过“自我缺失（Missing-self）”机制清除下调 MHC-I 以逃避 CD8⁺ T 细胞的病毒感染细胞与肿瘤细胞',
        '经表面 Fc 受体 CD16 识别抗体包被靶细胞，介导抗体依赖的细胞毒作用（ADCC）',
        '早期大量分泌干扰素-γ（IFN-γ）激活巨噬细胞并引导 Th1 型免疫应答'
      ],
      physiology: 'NK 细胞表面同时表达激活性受体（如 NKG2D，识别应激配体）与抑制性受体（KIR，识别正常自身 MHC-I）；当健康细胞 MHC-I 完整时抑制信号占优，细胞得以幸免。',
      bloodSupply: '随血液快速趋化至感染与肿瘤微环境。',
      innervation: '受 IL-2、IL-12、IL-15 与 I 型干扰素强效激活。',
      histology: '典型大颗粒淋巴细胞（LGL），胞质较宽阔并含明显嗜天青细胞毒颗粒。',
      relatedIds: ['CL_0000738', 'CL_0000084', 'UBERON_0002106'],
      clinicalSummary: 'NK 细胞缺陷患者对疱疹病毒科（HSV、VZV、CMV、EBV）反复重症感染高度易感；NK 细胞介导的 ADCC 是多种抗肿瘤单抗起效的关键机制。',
      pathologies: [
        { name: '原发性 NK 细胞缺陷', note: '表现为青少年期反复重症疱疹病毒或人乳头瘤病毒感染。' },
        { name: '结外 NK/T 细胞淋巴瘤', note: '与 EBV 高度相关，好发于鼻腔中线并呈血管中心性坏死破坏。' }
      ],
      diagnostics: '流式细胞术（CD3⁻CD16⁺CD56⁺ 计数）、NK 细胞杀伤活性测定。'
    },

    CL_0000576: {
      id: 'CL_0000576',
      nameZh: '单核细胞',
      nameEn: 'Monocyte',
      latin: 'Monocytus',
      system: 'hematologic',
      systemZh: '血液与造血系统',
      plates: ['male'],
      aliasOf: 'CL_0000738',
      summary: '外周血中体积最大的先天免疫白细胞，迁出血管进入组织后分化为巨噬细胞与树突状细胞，集吞噬清除、抗原呈递、炎症调控与组织修复于一身。',
      location: '源于骨髓髓系前体，在循环血中停留 1–3 天后迁入各实质器官，并有大量储备池驻留于脾脏红髓。',
      metrics: [
        { label: '占白细胞比例', value: '3–8% (0.2–0.8×10⁹/L)' },
        { label: '细胞直径', value: '15–20 μm (血中最大)' },
        { label: '经典标志', value: 'CD14⁺ / CD16' },
        { label: '组织分化', value: '巨噬细胞 / 树突状细胞' }
      ],
      functions: [
        '强力吞噬杀灭胞内菌、真菌、衰老细胞与坏死组织碎屑',
        '作为专职抗原呈递细胞桥接先天免疫与 T 细胞适应性免疫',
        '依微环境极化为促炎杀菌型（M1）或抗炎修复重塑型（M2）巨噬细胞'
      ],
      physiology: '单核细胞经 CCR2 趋化因子受体迅速响应组织损伤信号，在动脉粥样硬化病变中吞噬氧化型 LDL 转化为泡沫细胞，是斑块脂质核心形成的关键推手。',
      bloodSupply: '循环于全身血管并在炎症部位经黏附分子跨内皮迁出。',
      innervation: '受局部趋化因子（CCL2）、CSF-1 与细胞因子调控分化命运。',
      histology: '核呈肾形、马蹄形或分叶状，染色质疏松网状，胞质丰富灰蓝色常含细小空泡。',
      relatedIds: ['CL_0000738', 'UBERON_0002106', 'UBERON_0002371'],
      clinicalSummary: '单核细胞持续增多见于结核等慢性胞内菌感染、慢性炎症、恢复期感染及慢性粒单核细胞白血病（CMML）。',
      pathologies: [
        { name: '动脉粥样硬化泡沫细胞形成', note: '单核细胞迁入动脉内膜分化为巨噬细胞并吞噬氧化脂质，驱动慢性斑块炎症。' },
        { name: '肉芽肿性炎症（如结核）', note: '活化的巨噬细胞转化为上皮样细胞并融合为朗汉斯多核巨细胞包裹难清除病原体。' }
      ],
      diagnostics: '血常规单核细胞绝对计数、外周血涂片、组织病理 CD68 免疫组化。'
    },

    CL_0000233: {
      id: 'CL_0000233',
      nameZh: '血小板',
      nameEn: 'Platelet',
      latin: 'Thrombocytus',
      system: 'hematologic',
      systemZh: '血液与造血系统',
      plates: ['male'],
      aliasOf: 'CL_0000738',
      summary: '骨髓巨核细胞胞质脱落形成的无核双凸圆盘状小体，是血管破损后数秒内启动一期止血（血小板血栓）并为凝血酶原复合物提供磷脂反应平台的核心元件。',
      location: '循环于外周血中，约 30% 动力学可逆储存于脾脏，衰老后主要在脾与肝被清除。',
      metrics: [
        { label: '正常计数', value: '150–400 × 10⁹ / L' },
        { label: '直径', value: '2–4 μm (无细胞核)' },
        { label: '循环寿命', value: '7–10 天' },
        { label: '调控激素', value: '血小板生成素 (TPO)' }
      ],
      functions: [
        '经 GPIb-vWF 黏附于暴露的血管内皮下胶原，迅速变形伸出伪足并释放 ADP 与血栓素 A2（TXA2）',
        '激活 GPIIb/IIIa 受体借纤维蛋白原交联聚集，形成一期白色止血栓',
        '表面翻转暴露磷脂酰丝氨酸，催化凝血瀑布高效生成稳固纤维蛋白网，并释放 PDGF 促进血管修复'
      ],
      physiology: '阿司匹林不可逆乙酰化血小板 COX-1 抑制 TXA2 合成；氯吡格雷/替格瑞洛阻断 P2Y12 ADP 受体——因血小板无核无法新生酶，单剂阿司匹林抗血小板效应可持续整个血小板寿命周期（7–10 天）。',
      bloodSupply: '在血流层流边缘（近血管壁）高密度运行以随时响应内皮破损。',
      innervation: '非神经组织，表面富含多种凝血、ADP、肾上腺素与胶原激活受体。',
      histology: '微小淡紫色无核颗粒体，内含 α 颗粒（vWF、纤维蛋白原、PDGF）与致密颗粒（ADP、Ca²⁺、5-HT）。',
      relatedIds: ['UBERON_0000178', 'UBERON_0002371', 'UBERON_0002106', 'UBERON_0001621'],
      clinicalSummary: '血小板显著减少表现为皮肤瘀点、瘀斑与黏膜出血；异常活化聚集则是急性心梗与脑梗死血栓形成的核心环节。',
      pathologies: [
        { name: '免疫性血小板减少症 (ITP)', note: '抗血小板自身抗体致脾脏加速破坏与生成受抑，表现为皮肤黏膜出血点，凝血时间（PT/APTT）正常。' },
        { name: '血栓性血小板减少性紫癜 (TTP)', note: 'ADAMTS13 缺乏致超大 vWF 多聚体广泛诱发微血栓，致微血管病性溶血、血小板锐减与神经/肾损，需急诊血浆置换。' }
      ],
      diagnostics: '血常规血小板计数、血涂片排除假性聚集、血小板聚集功能测定与血栓弹力图（TEG）。'
    },

    // ==================== MUSCULOSKELETAL & INTEGUMENTARY ====================
    UBERON_0001134: {
      id: 'UBERON_0001134',
      nameZh: '骨骼肌组织',
      nameEn: 'Skeletal muscle tissue',
      latin: 'Textus muscularis striatus skeletalis',
      system: 'muscular',
      systemZh: '肌肉系统',
      plates: ['male'],
      summary: '附着于骨骼并受意识随意支配的横纹肌组织，占成人体重约 40%，不仅是运动与姿势的动力引擎，更是全身最大的葡萄糖代谢库、产热源与氨基酸储备池。',
      location: '遍布躯干与四肢，借肌腱跨越关节附着于骨面，成对拮抗协同发力。',
      metrics: [
        { label: '占体重比例', value: '≈ 38–45% (成人男性)' },
        { label: '基本收缩单位', value: '肌节 (Sarcomere, ≈2.2 μm)' },
        { label: '肌纤维分型', value: 'I 型慢氧化 / II 型快糖酵解' },
        { label: '餐后摄糖占比', value: '≈ 75–80% 胰岛素介导' }
      ],
      functions: [
        '通过肌动蛋白与肌球蛋白横桥滑行产生精准机械力，驱动肢体运动、呼吸与姿势稳定',
        '收缩时释放大量热量（寒战产热）维持核心体温，并作为静脉回流的“骨骼肌泵”',
        '经 GLUT4 吸收餐后绝大多数血糖，并在运动时分泌肌因子（Myokines）调节全身代谢与抗炎'
      ],
      physiology: '运动神经元动作电位触发神经肌肉接头释放乙酰胆碱，经横管（T-tubule）传至肌浆网释放 Ca²⁺，钙结合肌钙蛋白移开原肌球蛋白位点，启动消耗 ATP 的横桥周期滑行收缩。',
      bloodSupply: '极密集毛细血管网，剧烈运动时局部代谢舒张可使骨骼肌血流量激增 15–20 倍。',
      innervation: '脊髓前角 α 运动神经元构成运动单位；肌梭与高尔基腱器官实时向小脑和脊髓反馈长度与张力。',
      histology: '长圆柱形多核合胞体细胞，胞核紧贴肌膜周边，纵切面见规整明暗交替横纹；卫星细胞负责损伤修复。',
      relatedIds: ['UBERON_00024818', 'UBERON_0007844', 'UBERON_0001021', 'UBERON_0001103'],
      clinicalSummary: '肌肉量与肌力（握力、步速）是评估老年衰弱与全因死亡率的强预测指标；横纹肌溶解释放肌红蛋白可致急性肾衰竭。',
      pathologies: [
        { name: '横纹肌溶解症', note: '挤压伤、极端运动或他汀毒副反应致肌细胞崩解，表现为肌痛、茶色尿、血清肌酸激酶（CK）骤升与急性肾损伤。' },
        { name: '重症肌无力 (MG)', note: '抗乙酰胆碱受体抗体阻断神经肌肉传递，表现为“晨轻暮重”波动性眼睑下垂与四肢肌无力。' }
      ],
      diagnostics: '血清肌酸激酶（CK）与肌红蛋白、针极肌电图（EMG）、肌肉 MRI 与肌活检。'
    },

    UBERON_0001135: {
      id: 'UBERON_0001135',
      nameZh: '平滑肌组织',
      nameEn: 'Smooth muscle tissue',
      latin: 'Textus muscularis nonstriatus',
      system: 'muscular',
      systemZh: '肌肉系统',
      plates: ['male'],
      summary: '分布于空腔内脏与血管壁的无横纹非随意肌，以极低 ATP 耗能维持持久紧张性收缩与节律性蠕动，是血管血压、气道口径与胃肠排空的执行者。',
      location: '构成动脉静脉中膜、胃肠道肌层、支气管壁、膀胱逼尿肌、输尿管、瞳孔括约肌及竖毛肌。',
      metrics: [
        { label: '控制属性', value: '自主神经 / 激素 / 局部牵张' },
        { label: '钙敏蛋白', value: '钙调蛋白 (CaM) + MLCK' },
        { label: '节能机制', value: '闩锁状态 (极低耗能)' },
        { label: '功能分型', value: '单单位 (内脏) / 多单位 (虹膜)' }
      ],
      functions: [
        '胃肠与输尿管单单位平滑肌借缝隙连接同步传播慢波，推动食糜与尿液单向传输',
        '血管与气道平滑肌通过持续肌张力精细调节外周阻力、血压与通气分布',
        '独特“闩锁机制”使其以不足骨骼肌 1% 的能耗长期维持括约肌与血管张力'
      ],
      physiology: '平滑肌缺乏肌钙蛋白；胞内 Ca²⁺ 升高后结合钙调蛋白激活肌球蛋白轻链激酶（MLCK）磷酸化轻链启动收缩，而一氧化氮-cGMP 与 β2-cAMP 通路通过激活磷酸酶（MLCP）使其舒张。',
      bloodSupply: '由所在器官固有微血管网供应。',
      innervation: '交感、副交感自主神经膨体弥散释放递质，同时受局部牵张、氧分压与激素（血管紧张素、缩宫素等）调节。',
      histology: '长梭形单核细胞，中央卵圆形核，无肌节横纹，密体与密斑锚定肌丝网。',
      relatedIds: ['UBERON_0001981', 'UBERON_0002108', 'UBERON_0001255', 'UBERON_0002185'],
      clinicalSummary: '钙通道阻滞剂（氨氯地平）、硝酸酯类与 β2 激动剂（沙丁胺醇）均通过直接舒张平滑肌发挥核心治疗作用。',
      pathologies: [
        { name: '支气管痉挛与血管痉挛', note: '气道平滑肌过度收缩致哮喘急性发作；冠脉平滑肌痉挛诱发变异型心绞痛（Prinzmetal）。' },
        { name: '胃肠动力障碍', note: '平滑肌或间质 Cajal 起搏细胞功能失调引起胃轻瘫、肠易激或慢性假性肠梗阻。' }
      ],
      diagnostics: '测压检查（食管/直肠测压）、肺功能支气管舒张试验、平滑肌肌动蛋白（SMA）免疫组化。'
    },

    UBERON_00024818: {
      id: 'UBERON_00024818',
      nameZh: '骨组织',
      nameEn: 'Bone tissue',
      latin: 'Textus osseus',
      system: 'skeletal',
      systemZh: '骨骼系统',
      plates: ['male'],
      summary: '由有机胶原基质与羟基磷灰石矿盐复合而成的活体动态结缔组织，提供刚性力学支撑与脏器防护，并作为人体 99% 钙与 85% 磷的代谢银行终生重塑。',
      location: '构成成人全身 206 块骨骼的致密皮质骨外壳与承力网状松质骨小梁。',
      metrics: [
        { label: '成人骨总数', value: '206 块' },
        { label: '钙储存占比', value: '≈ 全身 99% 钙' },
        { label: '年重塑更新率', value: '皮质 3–5% / 松质 25%' },
        { label: '三大骨细胞', value: '成骨 / 破骨 / 骨细胞' }
      ],
      functions: [
        '支撑体重、作为骨骼肌杠杆放大运动速度与力量，保护脑、心、肺与脊髓',
        '在甲状旁腺激素（PTH）、活性维生素 D 与降钙素调控下动态释钙/储钙稳定血钙',
        '包绕庇护骨髓造血微环境，并分泌骨钙素等参与能量代谢调控'
      ],
      physiology: '骨组织遵循 Wolff 定律：嵌入骨基质的骨细胞感知机械应力变化，经 RANKL/OPG 信号轴协调破骨细胞吸收旧骨与成骨细胞沉积新骨，使骨小梁精确沿主受力方向排列。',
      bloodSupply: '滋养动脉、骨骺/干骺端动脉与骨膜血管网（骨折复位须珍视骨膜血供）。',
      innervation: '骨膜富含极敏锐的躯体感觉与痛觉神经末梢（骨折剧痛的主要来源）。',
      histology: '密质骨由同心层状哈弗斯系统（骨单位）构成；松质骨呈海绵状三维骨小梁网。基质 65% 为无机羟基磷灰石（抗压），35% 为 I 型胶原（抗拉韧性）。',
      relatedIds: ['UBERON_0007844', 'UBERON_0002371', 'UBERON_0001134'],
      clinicalSummary: '绝经后雌激素下降与老龄化致破骨吸收超过成骨形成，引发骨质疏松与脆性骨折（髋部、椎体、桡骨远端）。',
      pathologies: [
        { name: '骨质疏松症', note: '骨矿密度降低伴微结构破坏（DXA T 值 ≤ -2.5），轻微跌倒即可致髋部或椎体压缩骨折。' },
        { name: '骨软化症 / 佝偻病', note: '维生素 D 缺乏或低磷致类骨质矿化障碍，引起骨痛、肌无力与儿童骨骼畸形。' }
      ],
      diagnostics: '双能 X 线吸收测定法（DXA 骨密度金标准）、X 线/CT/MRI、血钙磷/PTH/25(OH)D 及骨转换标志物（CTX/P1NP）。'
    },

    UBERON_0007844: {
      id: 'UBERON_0007844',
      nameZh: '软骨组织',
      nameEn: 'Cartilage element',
      latin: 'Cartilago',
      system: 'skeletal',
      systemZh: '骨骼系统',
      plates: ['male'],
      summary: '无血管、无神经的坚韧弹性结缔组织，包覆滑膜关节表面实现近乎无摩擦负重滑行，并在呼吸道、耳廓与椎间盘中提供抗压支撑与缓冲。',
      location: '分布于全身滑膜关节面、肋软骨、鼻与气管支气管环、耳廓、会厌、半月板及椎间盘。',
      metrics: [
        { label: '三大类型', value: '透明 / 弹性 / 纤维软骨' },
        { label: '关节摩擦系数', value: '≈ 0.002–0.02 (低于冰面)' },
        { label: '含水量', value: '65–80% (蛋白聚糖锁水)' },
        { label: '血管与神经', value: '无 (靠滑液弥散营养)' }
      ],
      functions: [
        '关节透明软骨依靠富含负电荷的聚集蛋白聚糖吸水膨胀，产生极强抗压弹性与超低摩擦表面',
        '纤维软骨（椎间盘、半月板）承受巨大剪切与轴向冲击力',
        '胚胎与青少年期软骨骨化板（生长板）主导长骨纵向生长'
      ],
      physiology: '因缺乏血管与神经，关节软骨完全依赖关节周期性负重与卸载“泵吸”滑液营养；这也导致软骨一旦全层磨损，自我修复再生能力极其有限。',
      bloodSupply: '无内部血管，靠软骨膜或关节滑液渗透扩散营养。',
      innervation: '无痛觉神经（骨关节炎疼痛主要源自软骨下骨、滑膜炎与关节囊牵拉）。',
      histology: '透明软骨含 II 型胶原与透明基质（关节、气管）；弹性软骨富含弹性纤维（耳廓、会厌）；纤维软骨富含致密 I 型胶原（椎间盘、耻骨联合）。',
      relatedIds: ['UBERON_00024818', 'UBERON_0001134', 'UBERON_0003126'],
      clinicalSummary: '关节软骨退变磨损是骨关节炎的核心病理改变，科学适度负重运动反而有助于促进滑液循环滋养软骨。',
      pathologies: [
        { name: '骨关节炎 (OA)', note: '关节软骨进行性皲裂剥脱，伴软骨下骨硬化与骨赘形成，表现为负重关节痛与晨僵（<30 分钟）。' },
        { name: '椎间盘突出症', note: '纤维环破裂致髓核突出压迫神经根，腰椎多见坐骨神经放射痛与直腿抬高试验阳性。' }
      ],
      diagnostics: '关节负重位 X 线（评估关节间隙变窄）、高分辨软骨序列 MRI。'
    },

    UBERON_0001013: {
      id: 'UBERON_0001013',
      nameZh: '脂肪组织',
      nameEn: 'Adipose tissue',
      latin: 'Textus adiposus',
      system: 'integumentary',
      systemZh: '体被与脂肪系统',
      plates: ['male'],
      summary: '远不止于被动能量仓库，而是人体体积最大的内分泌与能量稳态器官，集甘油三酯储存、隔热缓冲、非寒战产热（棕色脂肪）及脂肪因子分泌于一体。',
      location: '广泛分布于皮下组织（占比约 80%）、腹腔大网膜与肠系膜（内脏脂肪）、肾周及骨髓腔；棕色脂肪少量存留于成人锁骨上与脊柱旁。',
      metrics: [
        { label: '能量密度', value: '≈ 9 kcal / g (极高效)' },
        { label: '健康体脂率 (男)', value: '12–20%' },
        { label: '核心脂肪因子', value: '瘦素 / 脂联素 / 抵抗素' },
        { label: '产热蛋白 (BAT)', value: 'UCP-1 (解偶联蛋白)' }
      ],
      functions: [
        '白色脂肪储存高密度甘油三酯，空腹时经脂解向全身供应游离脂肪酸与甘油',
        '分泌瘦素（Leptin）作用于下丘脑弓状核抑制食欲，分泌脂联素（Adiponectin）增强全身胰岛素敏感性',
        '棕色脂肪借线粒体 UCP-1 解偶联氧化磷酸化直接产热；肾周与眶内脂肪垫提供机械减震保护'
      ],
      physiology: '皮下脂肪与内脏脂肪代谢特性迥异：过量内脏脂肪易发生巨噬细胞浸润与慢性低度炎症，经门静脉直接向肝脏倾倒大量游离脂肪酸与炎性因子（TNF-α、IL-6），强烈驱动胰岛素抵抗。',
      bloodSupply: '高度可塑的微血管网，随脂肪库扩增同步血管生成。',
      innervation: '交感神经经 β3 受体激活脂肪分解及棕色脂肪产热。',
      histology: '白色脂肪细胞含单个巨大脂滴将细胞核挤至边缘（“印戒样”）；棕色脂肪细胞含多个小脂滴与极密集线粒体。',
      relatedIds: ['UBERON_0000014', 'UBERON_0002107', 'UBERON_0001264', 'UBERON_0001898'],
      clinicalSummary: '腰围与腰臀比比单纯 BMI 更能准确反映致病性内脏脂肪堆积与心血管代谢风险。',
      pathologies: [
        { name: '代谢综合征与中心性肥胖', note: '内脏脂肪过多聚集伴胰岛素抵抗、高血压、高甘油三酯与低 HDL-C，大幅升高 T2DM 与冠心病风险。' }
      ],
      diagnostics: 'BMI 与腰围测量、生物电阻抗/DXA 体成分分析、腹部 CT/MRI 精准量化内脏脂肪面积。'
    },

    UBERON_0000014: {
      id: 'UBERON_0000014',
      nameZh: '皮肤',
      nameEn: 'Zone of skin',
      latin: 'Cutis (Integumentum commune)',
      system: 'integumentary',
      systemZh: '体被与脂肪系统',
      plates: ['male'],
      summary: '人体表面积与重量均居首位的多功能屏障器官，由表皮、真皮与皮下组织构成，承担物理免疫防线、体温恒定调节、维生素 D 合成与丰富触痛温感觉。',
      location: '覆盖全身外表面，在眼睑最薄（≈0.5 mm），在掌跖最厚（≈4 mm），于口鼻肛门等处移行于黏膜。',
      metrics: [
        { label: '成人体表面积', value: '1.6–2.0 m²' },
        { label: '占体重比例', value: '≈ 12–16% (含皮下)' },
        { label: '表皮更新周期', value: '≈ 28 天' },
        { label: '汗腺总数', value: '≈ 200–400 万个' }
      ],
      functions: [
        '角质层脂质“砖墙结构”防止体内水分蒸发流失并阻挡病原体、化学物与紫外线侵入',
        '借真皮动静脉吻合丛血流量调节与外泌汗腺蒸发散热，实现大跨度核心体温恒定',
        '紫外线 UVB 照射下将 7-脱氢胆固醇转化为维生素 D3 前体',
        '分布密集的 Meissner、Pacini、Merkel 小体及游离神经末梢提供精细触压、振动与痛温觉'
      ],
      physiology: '基底层角质形成细胞持续增殖向上分化脱落；黑素细胞向邻近角质细胞输送黑素小体构筑“核上伞”保护 DNA 免受紫外损伤；朗格汉斯细胞执行表皮免疫监视。',
      bloodSupply: '真皮乳头下血管丛与深层血管丛，在指端具丰富动静脉短路精确调控散热。',
      innervation: '按脊神经皮节（Dermatomes）呈带状规则分布（如 T4 乳头平面、T10 脐平面），具极高神经定位价值。',
      histology: '表皮（角化复层鳞状上皮，分基底层至角质层五层）借波浪状真表皮交界紧扣富含胶原/弹性纤维的真皮层。',
      relatedIds: ['UBERON_0001013', 'UBERON_0001021', 'UBERON_0000310'],
      clinicalSummary: '大面积烧伤破坏皮肤屏障将迅速引发体液休克、低体温与败血症；皮肤皮疹与色素改变亦是多种内脏及免疫疾病的外在窗口。',
      pathologies: [
        { name: '恶性黑色素瘤', note: '早期识别遵循 ABCDE 法则（不对称、边界不整、颜色不均、直径 >6 mm、动态演变），早切预后佳。' },
        { name: '带状疱疹', note: '潜伏于背根神经节的水痘-带状疱疹病毒再激活，沿单侧皮节呈带状分布簇集水疱伴剧烈神经痛。' }
      ],
      diagnostics: '皮肤镜无创显微评估、Wood 灯、皮肤环钻/切除病理活检。'
    },

    UBERON_0000310: {
      id: 'UBERON_0000310',
      nameZh: '乳房 (乳腺区)',
      nameEn: 'Breast',
      latin: 'Mamma',
      system: 'integumentary',
      systemZh: '体被与脂肪系统',
      plates: ['male'],
      summary: '胸前壁浅筋膜内的改良大汗腺结构；男性保留乳头、乳晕及少量休眠退化乳腺导管组织，但在雌/雄激素失衡时仍可发生增生或肿瘤病变。',
      location: '居胸大肌表面浅筋膜内，平第 4 肋间隙水平（体表神经对应 T4 皮节）。',
      metrics: [
        { label: '解剖皮节', value: 'T4 肋间神经平面' },
        { label: '淋巴主引流', value: '同侧腋窝淋巴结 (>75%)' },
        { label: '男性特征', value: '退化导管 / 缺乏小叶' },
        { label: '激素敏感性', value: '雌激素促增生 / 雄激素抑制' }
      ],
      functions: [
        '在女性发育为完整泌乳器官；在男性中为保留的性征退化腺体结构',
        '保留激素受体（ER/PR），对体内雌雄激素比值变化高度敏感'
      ],
      physiology: '正常男性体内雄激素抑制乳腺导管增殖；当肝硬化（雌激素灭活减少）、药物（螺内酯、抗雄药）或睾丸功能减退导致雌/雄比值升高时，可诱发乳晕下腺体增生。',
      bloodSupply: '胸廓内动脉穿支、胸外侧动脉及肋间动脉分支。',
      innervation: '第 2–6 肋间神经前皮支与外侧皮支，第 4 肋间神经主导乳头感觉。',
      histology: '男性乳腺以纤维脂肪间质与稀疏短小导管为主，几乎不形成腺泡小叶。',
      relatedIds: ['UBERON_0000014', 'UBERON_0000029', 'UBERON_0000473'],
      clinicalSummary: '男性乳房发育症多为良性激素失衡，但单侧偏心、质硬无痛固定肿块伴乳头内陷或血性溢液须警惕男性乳腺癌（约占全部乳腺癌 1%）。',
      pathologies: [
        { name: '男性乳房发育症 (Gynecomastia)', note: '乳晕正下方对称性弹性橡胶感盘状增生，需与肥胖假性发育鉴别并排查药物、肝病及内分泌病因。' },
        { name: '男性乳腺癌', note: 'BRCA2 基因突变者风险显著升高，多为雌激素受体阳性浸润性导管癌。' }
      ],
      diagnostics: '乳腺高频超声、钼靶 X 线摄影、空芯针穿刺活检及性激素/肝功能评估。'
    },

    // ==================== MALE REPRODUCTIVE ====================
    UBERON_0000473: {
      id: 'UBERON_0000473',
      nameZh: '睾丸',
      nameEn: 'Testis',
      latin: 'Testis',
      system: 'reproductive',
      systemZh: '生殖系统',
      plates: ['male'],
      summary: '成对位于阴囊内的男性生殖腺，生精小管终生持续产生精子，间质 Leydig 细胞合成睾酮主导男性性征、肌骨代谢与生育功能。',
      location: '借精索悬垂于阴囊内，左侧常略低于右侧；阴囊提睾肌与肉膜维持其温度低于核心体温约 2–3°C。',
      metrics: [
        { label: '单侧体积/重量', value: '15–25 mL / 18–25 g' },
        { label: '生精周期', value: '≈ 64–74 天' },
        { label: '最适生精温度', value: '34–35 °C (低于体温)' },
        { label: '核心内分泌', value: '睾酮 (Leydig 细胞)' }
      ],
      functions: [
        '曲细精管内精原干细胞经减数分裂持续生成单倍体精子（每日约数千万至上亿）',
        '支持细胞（Sertoli 细胞）响应 FSH 构建血-睾屏障、滋养精子并分泌抑制素 B',
        '间质细胞（Leydig 细胞）响应 LH 合成睾酮，维持生精、性欲、肌肉量、骨密度与红细胞生成'
      ],
      physiology: '胚胎期睾丸在腹膜后发育并经腹股沟管下降入阴囊，因此其动脉血供直接源自高位的腹主动脉，淋巴引流亦直达腹主动脉旁淋巴结（而非腹股沟淋巴结）。',
      bloodSupply: '左右睾丸动脉起自腹主动脉（L2 水平）；蔓状静脉丛起逆流热交换降温作用（左侧直角汇入左肾静脉，故精索静脉曲张多见于左侧）。',
      innervation: '腹主动脉丛与肾丛交感传入纤维（T10–T11 节段，睾丸痛常牵涉至下腹与腹股沟）。',
      histology: '致密白膜分隔为 250–300 个睾丸小叶，内盘曲细长生精小管（总长数百米）。',
      relatedIds: ['UBERON_0001301', 'UBERON_0001000', 'UBERON_0002367', 'UBERON_0000007'],
      clinicalSummary: '青少年突发剧烈单侧阴囊痛伴提睾反射消失，必须第一时间排除睾丸扭转（黄金抢救窗 6 小时内）。',
      pathologies: [
        { name: '睾丸扭转', note: '精索轴向扭转阻断血运，属泌尿外科急症，彩色多普勒见睾丸血流信号消失需急诊手术复位固定。' },
        { name: '精索静脉曲张', note: '多见于左侧，站立时阴囊上方可触及“蚯蚓团状”曲张静脉，可致局部升温与精子活力下降。' }
      ],
      diagnostics: '阴囊彩色多普勒超声（首选）、精液常规分析、清晨总睾酮/LH/FSH 测定及肿瘤标志物（AFP/β-hCG/LDH）。'
    },

    UBERON_0001301: {
      id: 'UBERON_0001301',
      nameZh: '附睾',
      nameEn: 'Epididymis',
      latin: 'Epididymis',
      system: 'reproductive',
      systemZh: '生殖系统',
      plates: ['male'],
      summary: '紧贴睾丸后外侧缘的逗号形高度盘曲微管器官，负责吸收睾丸网液、使初生不活动精子在此获得运动能力与受精潜能并长期储存。',
      location: '贴附于睾丸上极与后外侧缘，分为附睾头、附睾体与附睾尾，下端无缝移行为输精管。',
      metrics: [
        { label: '单管拉直长度', value: '≈ 4–6 m (高度盘曲)' },
        { label: '精子通过成熟期', value: '≈ 10–14 天' },
        { label: '解剖分区', value: '头 / 体 / 尾 (储存区)' },
        { label: '上皮特征', value: '假复层柱状静纤毛上皮' }
      ],
      functions: [
        '重吸收约 90% 睾丸网输出液以高度浓缩精子悬液',
        '分泌特异糖蛋白修饰精子质膜，赋予精子前向运动力与顶体受精能力',
        '附睾尾在微酸性高渗低代谢环境中安全储存成熟精子待射精动员'
      ],
      physiology: '离开睾丸时的精子尚无游动与受精能力，必须在附睾微环境中历经近两周的生化成熟修饰才能具备生理生育功能。',
      bloodSupply: '睾丸动脉附睾支及输精管动脉吻合供血。',
      innervation: '盆丛交感神经支配尾部平滑肌在射精期强烈收缩排空精子。',
      histology: '高柱状主细胞表面具极长微绒毛（静纤毛）执行吸收与分泌，外周平滑肌层自头向尾逐渐增厚。',
      relatedIds: ['UBERON_0000473', 'UBERON_0001000', 'UBERON_0000998'],
      clinicalSummary: '急性附睾炎是成人单侧阴囊肿痛最常见原因，需与睾丸扭转迅速鉴别（附睾炎多渐进起病、托高阴囊疼痛减轻即 Prehn 征阳性，超声见血流增多）。',
      pathologies: [
        { name: '急性附睾炎', note: '青年多由衣原体/淋球菌逆行感染所致，中老年多与大肠杆菌尿路感染相关，抗生素规范治疗预后良好。' },
        { name: '附睾囊肿（精液囊肿）', note: '附睾头部常见无痛性光滑囊性肿物，透光试验阳性，多为良性无需手术。' }
      ],
      diagnostics: '阴囊彩色多普勒超声（鉴别血流增多 vs 缺血扭转）、尿常规与病原体核酸检测。'
    },

    UBERON_0001000: {
      id: 'UBERON_0001000',
      nameZh: '输精管',
      nameEn: 'Vas deferens',
      latin: 'Ductus deferens',
      system: 'reproductive',
      systemZh: '生殖系统',
      plates: ['male'],
      summary: '管壁极其厚实的肌性输送管，起自附睾尾，沿精索穿腹股沟管入盆腔绕膀胱后方下行，末端膨大并与精囊管汇合为射精管。',
      location: '经阴囊、腹股沟管与盆腔侧壁弧形走行，在阴囊皮下触诊呈极具特征的坚韧“电线/绳索感”。',
      metrics: [
        { label: '单侧全长', value: '≈ 40–45 cm' },
        { label: '肌层特征', value: '三层极厚平滑肌' },
        { label: '末端汇合', value: '与精囊管合为射精管' },
        { label: '绝育靶点', value: '阴囊段输精管结扎术' }
      ],
      functions: [
        '在交感神经发射阶段通过强力三层平滑肌蠕动，瞬间将成熟精子从附睾尾高速泵入前列腺部尿道',
        '壶腹部兼具少量精子暂存缓冲功能'
      ],
      physiology: '因具有相对于狭小管腔极其厚实的三层平滑肌（内纵、中环、外纵），输精管在极短时间内即可产生高推力定向收缩完成泌精过程。',
      bloodSupply: '输精管动脉（多起自膀胱上或下动脉），并与睾丸动脉形成重要吻合。',
      innervation: '密集交感去甲肾上腺素能神经纤维（源自盆丛）。',
      histology: '狭小星形管腔衬假复层柱状静纤毛上皮，外被极厚三层平滑肌。',
      relatedIds: ['UBERON_0001301', 'UBERON_0000998', 'UBERON_0002367', 'UBERON_0000473'],
      clinicalSummary: '先天性双侧输精管缺如（CBAVD）与 CFTR 基因突变高度相关，表现为梗阻性无精症；输精管结扎术是安全高效的男性长效节育方式。',
      pathologies: [
        { name: '先天性输精管缺如 (CBAVD)', note: '体格检查阴囊内触不到绳索状输精管，精液量少、偏酸且果糖阴性，但睾丸生精正常。' }
      ],
      diagnostics: '专科体格触诊、经直肠超声（TRUS）、精液果糖分析与 CFTR 基因检测。'
    },

    UBERON_0000998: {
      id: 'UBERON_0000998',
      nameZh: '精囊',
      nameEn: 'Seminal vesicle',
      latin: 'Glandula vesiculosa (Vesicula seminalis)',
      system: 'reproductive',
      systemZh: '生殖系统',
      plates: ['male'],
      summary: '成对位于膀胱底后方的盘曲囊状附属腺体，并非储存精子的仓库，而是分泌占精液总量约 60–70% 的碱性富果糖营养液的主力腺体。',
      location: '居膀胱底与直肠之间、前列腺后上方、输精管壶腹外侧，其排泄管与输精管汇合为射精管穿前列腺入尿道。',
      metrics: [
        { label: '精液体积占比', value: '≈ 60–70%' },
        { label: '关键能量底物', value: '果糖 (供精子运动 ATP)' },
        { label: '关键功能成分', value: '精液凝固蛋白 / 前列腺素' },
        { label: '腺液 pH', value: '弱碱性 (7.4–7.8)' }
      ],
      functions: [
        '分泌高浓度果糖为精子鞭毛运动提供直接代谢燃料',
        '碱性缓冲液中和女性生殖道酸性环境以延长精子存活时间',
        '分泌精液凝固蛋白使刚射出精液短暂凝固，并含前列腺素调节生殖道平滑肌活动'
      ],
      physiology: '精囊腺上皮发育与分泌功能严格依赖雄激素（双氢睾酮 DHT）维持；射精时交感神经驱动其平滑肌强力排空。',
      bloodSupply: '膀胱下动脉与直肠中动脉分支。',
      innervation: '盆丛交感纤维（驱动射精期收缩）与副交感纤维。',
      histology: '高度折叠呈蜂窝状的黏膜皱襞覆假复层柱状分泌上皮，外被两层平滑肌。',
      relatedIds: ['UBERON_0001000', 'UBERON_0002367', 'UBERON_0001255'],
      clinicalSummary: '精囊炎是中青年男性血精最常见良性病因；前列腺癌向外侵犯精囊（T3b 期）是重要分期节点。',
      pathologies: [
        { name: '急性/慢性精囊炎', note: '典型表现为粉红或暗红色血精、射精痛及下腹会阴坠胀，多伴前列腺炎。' }
      ],
      diagnostics: '经直肠超声（TRUS）、盆腔多参数 MRI、精液常规与精浆果糖测定。'
    },

    UBERON_0002367: {
      id: 'UBERON_0002367',
      nameZh: '前列腺',
      nameEn: 'Prostate gland',
      latin: 'Prostata',
      system: 'reproductive',
      systemZh: '生殖系统',
      plates: ['male'],
      summary: '男性独有的栗子形纤维肌性附属腺体，环绕膀胱颈下方尿道起始部，分泌占精液约 25–30% 的弱酸性稀薄前列腺液及前列腺特异性抗原（PSA）。',
      location: '居膀胱颈正下方、耻骨联合后方、直肠前壁紧邻处（直肠指检可直接触及后叶）；尿道前列腺部与射精管穿行其中。',
      metrics: [
        { label: '正常体积/重量', value: '≈ 20 mL / 20 g' },
        { label: 'McNeal 分区', value: '外周带 / 移行带 / 中央带' },
        { label: '精液体积占比', value: '≈ 25–30%' },
        { label: '核心蛋白酶', value: 'PSA (促精液液化)' }
      ],
      functions: [
        '分泌含柠檬酸、锌离子与纤维蛋白溶酶（PSA）的乳白色前列腺液，在射精后 15–30 分钟液化精液释放精子',
        '肌纤维基质在射精期收缩关闭膀胱颈，防止精液逆行进入膀胱'
      ],
      physiology: '前列腺高度依赖 5α-还原酶将睾酮转化为强效双氢睾酮（DHT）维持生长。解剖分区与疾病高度对应：移行带（环绕尿道）是良性前列腺增生（BPH）好发区，外周带（靠近直肠）是约 75% 前列腺癌的起源区。',
      bloodSupply: '膀胱下动脉、阴部内动脉与直肠中动脉分支；前列腺静脉丛与无瓣膜的椎静脉丛（Batson 丛）相通，解释了前列腺癌极易发生腰椎与骨盆骨转移。',
      innervation: '盆神经丛海绵体神经紧贴前列腺后外侧包膜走行（根治术需保留神经血管束以维持勃起功能）。',
      histology: '30–50 个复管泡状腺体埋藏于致密纤维平滑肌基质中，腺腔内随年龄可见嗜酸性淀粉样小体。',
      relatedIds: ['UBERON_0001255', 'UBERON_0000998', 'UBERON_0001052', 'UBERON_0000989'],
      clinicalSummary: '良性前列腺增生（BPH）与前列腺癌是中老年男性最常见的泌尿生殖系统疾病。',
      pathologies: [
        { name: '良性前列腺增生 (BPH)', note: '移行带增生压迫尿道，表现为尿频、夜尿增多、排尿踌躇、尿线变细与残余尿增多；α1 阻滞剂与 5α-还原酶抑制剂为一线药物。' },
        { name: '前列腺癌', note: '多起于外周带，早期常无症状，PSA 筛查、直肠指检与多参数 MRI（PI-RADS）联合靶向穿刺是早诊核心。' }
      ],
      diagnostics: '血清总/游离 PSA、直肠指检（DRE）、前列腺多参数 MRI（mpMRI）及超声引导穿刺活检（Gleason 评分）。'
    },

    UBERON_0000989: {
      id: 'UBERON_0000989',
      nameZh: '阴茎',
      nameEn: 'Penis',
      latin: 'Penis',
      system: 'reproductive',
      systemZh: '生殖系统',
      plates: ['male'],
      summary: '由两条背侧阴茎海绵体与一条腹侧包绕尿道的尿道海绵体构成的男性外生殖与排尿器官，借精密血管-神经血流动力学机制完成排尿与勃起射精功能。',
      location: '附着于会阴浅隙耻骨弓下方，分根、体与龟头三部，海绵体外包致密坚韧的白膜。',
      metrics: [
        { label: '三大勃起柱', value: '2 阴茎海绵体 + 1 尿道海绵体' },
        { label: '勃起核心递质', value: 'NO → cGMP (副交感 S2–S4)' },
        { label: '射精核心支配', value: '交感 T11–L2 + 阴部神经' },
        { label: '主供血动脉', value: '阴部内动脉 (海绵体动脉)' }
      ],
      functions: [
        '海绵体部尿道作为排尿与排精的共同终端输出管道',
        '副交感刺激释放一氧化氮（NO）扩张海绵体窦充血并压闭白膜下导静脉，形成高内压刚性勃起'
      ],
      physiology: '勃起（Point: Parasympathetic S2–S4）与射精（Shoot: Sympathetic T11–L2）由不同自主神经分支精确分工。PDE5 抑制剂（如西地那非）通过阻止 cGMP 降解来强化生理性 NO 介导的海绵体平滑肌舒张。',
      bloodSupply: '阴部内动脉分出的阴茎背动脉、阴茎深（海绵体）动脉与尿道球动脉。',
      innervation: '阴部神经阴茎背神经司龟头与皮肤感觉；盆内脏神经经海绵体神经司勃起。',
      histology: '海绵体由内皮衬覆的血窦与平滑肌小梁构成，外覆坚韧抗张的胶原白膜（Tunica albuginea）。',
      relatedIds: ['UBERON_0002367', 'UBERON_0001255', 'UBERON_0000473'],
      clinicalSummary: '血管性勃起功能障碍（ED）常早于冠心病症状 2–5 年出现，是全身动脉内皮功能障碍的早期临床预警信号。',
      pathologies: [
        { name: '勃起功能障碍 (ED)', note: '内皮 NO 生物利用度下降、动脉硬化、糖尿病神经病变或心理因素所致，需同步筛查心血管危险因素。' },
        { name: '缺血性阴茎异常勃起 (Priapism)', note: '无性刺激下痛性持续勃起 >4 小时致海绵体缺氧酸中毒，属泌尿外科急症，需急诊抽吸与 α 激动剂注射。' }
      ],
      diagnostics: '国际勃起功能指数（IIEF-5）、海绵体彩色多普勒超声、夜间勃起监测与心血管代谢评估。'
    }
  };

  global.ANATOMY_MALE_SYSTEMS = MALE_SYSTEMS;
})(window);
