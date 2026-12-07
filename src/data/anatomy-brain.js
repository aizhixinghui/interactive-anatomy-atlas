(function (global) {
  'use strict';

  const BRAIN_DATA = {
    UBERON_0000956: {
      id: 'UBERON_0000956',
      nameZh: '大脑皮质',
      nameEn: 'Cerebral cortex',
      latin: 'Cortex cerebri',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      summary: '覆盖大脑半球表面的多层灰质结构，是人类意识、知觉、语言、执行功能与精细运动控制的最高级神经中枢。',
      location: '覆盖端脑左右半球外表面，通过脑沟与脑回高度折叠以在有限颅腔内最大化表面积。',
      metrics: [
        { label: '表面积', value: '2,200–2,600 cm²' },
        { label: '皮质厚度', value: '1.5–4.5 mm' },
        { label: '神经元数量', value: '≈ 1.6 × 10¹⁰' },
        { label: '新皮质分层', value: '6 层 (I–VI)' }
      ],
      functions: [
        '整合躯体感觉、视觉、听觉与前庭信息，形成意识知觉',
        '通过皮质脊髓束启动与调控精细随意运动',
        '承担语言理解与表达、工作记忆、抽象推理与社会认知'
      ],
      physiology: '新皮质由水平六层（分子层至多形细胞层）与垂直功能柱（微柱/大柱）构成。第 IV 层主要接收丘脑特异投射，第 V 层锥体神经元发出下行投射至脑干与脊髓，第 II/III 层负责皮质-皮质联合联络。',
      bloodSupply: '大脑前动脉（内侧面）、大脑中动脉（外侧凸面）、大脑后动脉（枕叶及颞叶底面）；经皮质静脉汇入上矢状窦及横窦。',
      innervation: '接收来自丘脑、蓝斑核（去甲肾上腺素）、中缝核（5-HT）、基底前脑（乙酰胆碱）与腹侧被盖区（多巴胺）的广泛上行调制投射。',
      histology: '由兴奋性谷氨酸能锥体细胞（约 80%）与抑制性 GABA 能中间神经元（约 20%）构成，胶质细胞支持突触稳态与髓鞘化。',
      relatedIds: ['UBERON_0001870', 'UBERON_0001872', 'UBERON_0001871', 'UBERON_0002021', 'UBERON_0001897'],
      clinicalSummary: '皮质局灶性损害产生典型的定位神经体征（失语、偏盲、单瘫、局灶性癫痫），弥漫性退变则表现为痴呆综合征。',
      pathologies: [
        { name: '急性缺血性脑卒中', note: '大脑中动脉供血区梗死常致对侧偏瘫、偏身感觉障碍及优势半球失语。' },
        { name: '阿尔茨海默病 (AD)', note: 'β-淀粉样蛋白斑块与 tau 神经原纤维缠结自内嗅皮质向联合皮质扩散，致进行性认知衰退。' },
        { name: '局灶性癫痫', note: '局部皮质神经元异常超同步化放电，表现与起始皮质功能区高度对应。' }
      ],
      diagnostics: '头颅高分辨 MRI（T1/T2/FLAIR/DWI）评估皮质厚度与梗死；脑电图（EEG）捕捉皮质同步放电；FDG-PET 评估区域代谢。'
    },

    UBERON_0001870: {
      id: 'UBERON_0001870',
      nameZh: '额叶皮质',
      nameEn: 'Frontal cortex',
      latin: 'Cortex lobi frontalis',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      summary: '大脑半球最前部且体积最大的脑叶皮质，涵盖初级运动皮质、前运动区、Broca 语言区与前额叶执行网络。',
      location: '位于中央沟前方、外侧沟上方，占据颅前窝底以上的大脑半球前三分之一。',
      metrics: [
        { label: '占皮质比例', value: '≈ 33–38%' },
        { label: '核心分区', value: 'BA 4, 6, 8–12, 44–47' },
        { label: '成熟年龄', value: '≈ 25 岁' },
        { label: '主供血动脉', value: 'ACA / MCA' }
      ],
      functions: [
        '中央前回（BA 4）主导对侧躯体精细随意运动的皮质脊髓输出',
        '前运动区与辅助运动区（BA 6）负责运动计划、序列编程与双侧协调',
        '优势半球额下回后部（Broca 区，BA 44/45）掌管语言运动产出'
      ],
      physiology: '额叶呈明显的前后功能梯度：后部紧邻中央沟执行具体运动指令，中部负责动作准备与眼动控制（额叶眼动区 BA 8），前部前额叶处理抽象目标、行为抑制与价值评估。',
      bloodSupply: '大脑前动脉（内侧面及上缘）与大脑中动脉上干（外侧面及 Broca 区）。',
      innervation: '经基底节-丘脑-皮质环路（纹状体→苍白球→丘脑腹前/腹外侧核）及小脑-丘脑通路接受强反馈调制。',
      histology: '初级运动皮质（无颗粒皮质）第 V 层富含巨大的 Betz 锥体细胞，第 IV 层相对薄弱；前额叶则为典型的颗粒皮质。',
      relatedIds: ['UBERON_0000451', 'UBERON_0002702', 'UBERON_0001872', 'UBERON_0001873'],
      clinicalSummary: '额叶病变可引起对侧上运动神经元瘫痪、运动性失语、人格去抑制、淡漠及原始反射重现（如强握反射）。',
      pathologies: [
        { name: 'Broca 失语（表达性失语）', note: '优势半球额下回受损致语言不流利、电报式语句，但听觉理解相对保留。' },
        { name: '额颞叶痴呆 (FTD)', note: '行为变异型表现突出的社交去抑制、共情丧失、淡漠与执行功能障碍。' }
      ],
      diagnostics: '神经心理学成套测验（连线测验、Stroop、词语流畅性）；MRI 可见额叶萎缩或梗死灶。'
    },

    UBERON_0000451: {
      id: 'UBERON_0000451',
      nameZh: '前额叶皮质',
      nameEn: 'Prefrontal cortex',
      latin: 'Cortex praefrontalis',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      summary: '额叶最前部的高级联合皮质，主导工作记忆、认知灵活性、冲动抑制、长期决策与社会情绪调节。',
      location: '位于额叶前运动区（BA 6）前方，细分为背外侧（dlPFC）、眶额（OFC）与腹内侧（vmPFC）三大功能亚区。',
      metrics: [
        { label: 'Brodmann 分区', value: 'BA 9–12, 46, 47' },
        { label: '髓鞘化周期', value: '出生至 25 岁' },
        { label: '主要丘脑联系', value: '背内侧核 (MD)' },
        { label: '单胺调制', value: 'DA / NE 倒U曲线' }
      ],
      functions: [
        '背外侧前额叶（dlPFC）维持与操纵工作记忆、执行计划与认知控制',
        '眶额/腹内侧区（OFC/vmPFC）整合情绪效价、奖赏预期与社会规范决策',
        '对杏仁核等边缘系统施加自上而下的情绪抑制与重评调控'
      ],
      physiology: '前额叶第 III 层锥体细胞具有密集的递归兴奋性微环路，可在刺激消失后维持持续延迟放电（工作记忆的细胞基础）。其功能高度依赖中脑皮质多巴胺（D1）与蓝斑去甲肾上腺素（α2A）的适宜浓度。',
      bloodSupply: '大脑前动脉额极支及大脑中动脉额支。',
      innervation: '与丘脑背内侧核（MD）形成双向联系，并经额纹状体环路投射至尾状核与伏隔核。',
      histology: '典型颗粒型新皮质，第 III 层锥体神经元树突棘密度显著高于初级感觉区，反映高度复杂的多模态突触整合。',
      relatedIds: ['UBERON_0001870', 'UBERON_0002702', 'UBERON_0001876', 'UBERON_0003027'],
      clinicalSummary: '前额叶环路功能失调是精神分裂症阴性/认知症状、ADHD、重度抑郁及冲动控制障碍的核心神经基础。',
      pathologies: [
        { name: '眶额综合征', note: '双侧眶额叶创伤或肿瘤致判断力丧失、情绪易激惹与社会行为失范（经典 Phineas Gage 病例）。' },
        { name: '执行功能障碍综合征', note: 'dlPFC 受损表现为持续动作（perseveration）、计划不能与工作记忆显著下降。' }
      ],
      diagnostics: '威斯康星卡片分类测验（WCST）、Go/No-Go 任务；fMRI 可定量评估执行网络激活。'
    },

    UBERON_0002702: {
      id: 'UBERON_0002702',
      nameZh: '额中回',
      nameEn: 'Middle frontal gyrus',
      latin: 'Gyrus frontalis medius',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '额叶外侧面宽阔的纵向脑回，是背外侧前额叶（dlPFC）的核心解剖载体，参与工作记忆、注意定向与书写运动。',
      location: '位于额上沟与额下沟之间，前方衔接额极，后方毗邻中央前沟。',
      metrics: [
        { label: 'Brodmann 分区', value: 'BA 9, 46, 8, 6' },
        { label: '背腹界限', value: '额上沟 / 额下沟' },
        { label: '核心网络', value: '中央执行网络' },
        { label: '主供血', value: 'MCA 上干' }
      ],
      functions: [
        '中前部（BA 9/46）作为工作记忆与高级认知控制的枢纽',
        '后部毗邻额叶眼动区（BA 8），控制向对侧的随意扫视眼动',
        '优势半球后部（Exner 区）与精细书写运动编程相关'
      ],
      physiology: '额中回与顶内沟构成额顶控制网络（FPN），在复杂多步骤任务中动态切换注意焦点，并协调背侧与腹侧注意系统。',
      bloodSupply: '大脑中动脉额前支与中央前沟动脉。',
      innervation: '经上纵束（SLF II/III）与顶下小叶及缘上回紧密互联。',
      histology: '六层颗粒型联合新皮质，长程皮质-皮质联络纤维发达。',
      relatedIds: ['UBERON_0000451', 'UBERON_0001870', 'UBERON_0001872'],
      clinicalSummary: '左侧背外侧额中回是经颅磁刺激（rTMS）治疗难治性抑郁症的经典临床靶点。',
      pathologies: [
        { name: '凝视麻痹', note: '额叶眼动区受损时，急性期双眼常偏向病灶同侧（“看病灶”）。' },
        { name: '重度抑郁症神经调控靶区', note: '左侧 dlPFC 低代谢常与抑郁情绪调控受损相关，高频 rTMS 可改善症状。' }
      ],
      diagnostics: '结构 MRI 定位额上/额下沟解剖标志；神经导航 rTMS 定位 BA 46。'
    },

    UBERON_0001872: {
      id: 'UBERON_0001872',
      nameZh: '顶叶',
      nameEn: 'Parietal lobe',
      latin: 'Lobus parietalis',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '整合躯体感觉、空间位置感知、手眼协调与数值/阅读处理的多模态联合脑叶。',
      location: '位于中央沟后方、顶枕沟前方及外侧沟后支上方，分为中央后回、顶上小叶与顶下小叶（缘上回与角回）。',
      metrics: [
        { label: '核心分区', value: 'BA 1–3, 5, 7, 39, 40' },
        { label: '前界标志', value: '中央沟' },
        { label: '主要通路', value: '背侧空间流 (Where)' },
        { label: '主供血', value: 'MCA / ACA' }
      ],
      functions: [
        '中央后回（BA 3, 1, 2）接收对侧躯体精细触觉、本体觉与振动觉',
        '非优势（通常右侧）顶叶主导三维空间注意与躯体图式构建',
        '优势（通常左侧）角回与缘上回参与计算、读写、左右定向与工具使用（运用功能）'
      ],
      physiology: '丘脑腹后核（VPL/VPM）将躯体感觉信息按倒置体表拓扑（感觉小人）投射至中央后回，再向后级联至顶上/顶下小叶，与视觉背侧流融合实现空间定位与伸手抓取坐标转换。',
      bloodSupply: '大脑中动脉顶前/顶后支（外侧面）及大脑前动脉楔前支（内侧面）。',
      innervation: '接收丘脑腹后核与枕核投射，经上纵束与额叶运动/执行区双向互联。',
      histology: '初级躯体感觉皮质（BA 3b）第 IV 层颗粒细胞极为发达，称为颗粒型皮质（koniocortex）。',
      relatedIds: ['UBERON_0001870', 'UBERON_0002021', 'UBERON_0001871', 'UBERON_0001897'],
      clinicalSummary: '顶叶损害可引发高度特异的高级皮质综合征，如半侧空间忽略与 Gerstmann 综合征。',
      pathologies: [
        { name: '半侧空间忽略 (Hemineglect)', note: '多见于右侧顶叶卒中，患者忽视左侧空间刺激（如只画钟表右半侧）。' },
        { name: 'Gerstmann 综合征', note: '优势半球角回病变四联征：失算、失写、手指失认与左右定向障碍。' },
        { name: '观念运动性失用', note: '肌力与理解正常，但无法按指令执行熟练动作（如模拟刷牙）。' }
      ],
      diagnostics: '画钟测验、线段二等分测验评估空间忽略；皮质感觉检查（实体觉、两点辨别觉）。'
    },

    UBERON_0001871: {
      id: 'UBERON_0001871',
      nameZh: '颞叶',
      nameEn: 'Temporal lobe',
      latin: 'Lobus temporalis',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      summary: '位于大脑外侧沟下方的脑叶，承担听觉加工、语言理解、视觉物体识别（腹侧流）以及内侧颞叶情景记忆与情绪处理。',
      location: '占据颅中窝，上方以外侧沟与额顶叶分界，后方移行于枕叶，内侧面包绕海马结构与杏仁核。',
      metrics: [
        { label: '核心分区', value: 'BA 20–22, 37, 38, 41–42' },
        { label: '听觉皮质', value: 'Heschl 横回 (BA 41)' },
        { label: '语言理解区', value: 'Wernicke 区 (BA 22)' },
        { label: '主供血', value: 'MCA 下干 / PCA' }
      ],
      functions: [
        '初级听觉皮质解析声音频率拓扑（音调地图）与时间节律',
        '优势半球颞上回后部（Wernicke 区）负责口语与书面语语义理解',
        '颞下回与梭状回负责复杂视觉客体与面孔识别；内侧颞叶主管陈述性记忆巩固'
      ],
      physiology: '听觉信息经内侧膝状体投射至颞横回；视觉信息沿枕颞腹侧通路（What 通路）逐级抽象为物体与语义表征；内侧颞叶则与海马-杏仁核构成记忆与情绪枢纽。',
      bloodSupply: '大脑中动脉颞支（外侧面）与大脑后动脉颞下支（底面及内侧面）。',
      innervation: '通过弓状束/上纵束连接 Broca 区，通过下纵束连接枕叶，通过钩束连接眶额叶。',
      histology: '外侧为六层新皮质，向内侧经旁海马回过渡为三层异源皮质（古皮质/旧皮质）。',
      relatedIds: ['UBERON_0002771', 'UBERON_0002421', 'UBERON_0001876', 'UBERON_0002021'],
      clinicalSummary: '颞叶是成人局灶性癫痫最常见的起源区，且对单纯疱疹病毒脑炎与阿尔茨海默病高度易感。',
      pathologies: [
        { name: 'Wernicke 失语（感觉性失语）', note: '优势半球颞上回后部受损致语流顺畅但语义空洞/错语，听理解严重受损。' },
        { name: '颞叶癫痫 (TLE)', note: '典型先兆包括上腹上升感、似曾相识感（déjà vu）及口咽自动症。' },
        { name: '对侧上象限盲', note: '绕行颞叶的 Meyer 视辐射襻受损，产生“天空馅饼样”视野缺损。' }
      ],
      diagnostics: '长程视频脑电图（VEEG）、冠状位高分辨海马 MRI、视野计检查。'
    },

    UBERON_0002771: {
      id: 'UBERON_0002771',
      nameZh: '颞中回',
      nameEn: 'Middle temporal gyrus',
      latin: 'Gyrus temporalis medius',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '颞叶外侧中部的多模态语义联合脑回，连接听觉、视觉与语言网络，是词汇语义提取与运动知觉整合的关键枢纽。',
      location: '位于颞上沟与颞下沟之间，前起颞极，后延至角回及枕外侧皮质。',
      metrics: [
        { label: 'Brodmann 分区', value: 'BA 21 (后部邻 BA 37)' },
        { label: '上下界限', value: '颞上沟 / 颞下沟' },
        { label: '核心功能', value: '词汇语义 / 视听整合' },
        { label: '主供血', value: 'MCA 下干' }
      ],
      functions: [
        '参与词汇-概念映射与句子语义整合（左侧优势）',
        '后部（近 MT/V5 交界区）参与视觉运动与工具动作表征',
        '整合面孔表情、语调与社会线索以支持社会认知'
      ],
      physiology: '颞中回经下额枕束（IFOF）和弓状束腹侧支与额下回形成双流语言模型的腹侧语义通路，将语音/字形表征映射到概念记忆网络。',
      bloodSupply: '大脑中动脉颞中支与颞后支。',
      innervation: '与颞上回、角回、前颞叶语义枢纽及额下回三角部紧密双向投射。',
      histology: '六层高级联合新皮质，联络纤维丰富。',
      relatedIds: ['UBERON_0001871', 'UBERON_0001872', 'UBERON_0002021'],
      clinicalSummary: '左侧颞中回后部损伤常导致命名性失语与词汇理解障碍，是神经外科术中语言功能区保护重点。',
      pathologies: [
        { name: '命名性失语 / 语义理解缺损', note: '患者能描述物品用途但难以提取准确名词，复述相对保留。' },
        { name: '语义性痴呆进展受累', note: '前颞叶与颞中回进行性萎缩导致概念知识逐步瓦解。' }
      ],
      diagnostics: '波士顿命名测验、任务态 fMRI 语言定位、术中直接电刺激定位。'
    },

    UBERON_0002021: {
      id: 'UBERON_0002021',
      nameZh: '枕叶',
      nameEn: 'Occipital lobe',
      latin: 'Lobus occipitalis',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '位于大脑半球最后端的视觉信息处理中枢，包含初级视皮质（V1，纹状皮质）及多级视觉联合皮质（V2–V5）。',
      location: '位于顶枕沟及枕前切迹连线后方，底面坐落于小脑幕之上，内侧面以距状沟为中心。',
      metrics: [
        { label: 'Brodmann 分区', value: 'BA 17 (V1), 18, 19' },
        { label: '标志沟回', value: '距状沟 / 楔叶 / 舌回' },
        { label: '黄斑表征占比', value: '≈ 50% V1 面积' },
        { label: '主供血', value: '大脑后动脉 (PCA)' }
      ],
      functions: [
        '初级视皮质（BA 17）以严格的视网膜拓扑接收对侧半视野的方位、对比度、色觉与双眼视差信号',
        '向背侧顶叶输出运动与空间位置流（Where/How 通路）',
        '向腹侧颞叶输出形状、颜色与物体/面孔识别流（What 通路）'
      ],
      physiology: '外侧膝状体发出的视辐射终止于距状沟上下唇的第 IVc 层（Gennari 纹）。黄斑区在枕极具有极高的皮质放大倍数，确保中心高敏锐度视力。',
      bloodSupply: '大脑后动脉距状沟支为主；枕极黄斑区常获大脑中动脉吻合支双重血供（黄斑回避的解剖基础）。',
      innervation: '主要接受丘脑外侧膝状体（LGN）及丘脑枕投射，并向顶叶、颞叶及上丘发出反馈投射。',
      histology: '初级视皮质第 IV 层内含肉眼可见的水平有髓纤维带——Gennari 线，故名纹状皮质。',
      relatedIds: ['UBERON_0001872', 'UBERON_0001871', 'UBERON_0001897', 'UBERON_0000970'],
      clinicalSummary: '单侧枕叶梗死致伴黄斑回避的对侧同向性偏盲；双侧损害可致皮质盲（瞳孔对光反射仍完整）。',
      pathologies: [
        { name: '同向性偏盲（伴黄斑回避）', note: 'PCA 闭塞引起对侧视野缺损，因枕极双重血供中心视力常得以保留。' },
        { name: 'Anton 综合征', note: '双侧枕叶受损致皮质盲，但患者否认失明并出现虚构视觉体验。' },
        { name: '视觉先兆偏头痛', note: '枕叶皮质扩散性抑制引发闪光锯齿状暗点（城堡样幻视）。' }
      ],
      diagnostics: '自动视野计检查、视觉诱发电位（VEP）、头颅 MRI 及 MRA（评估大脑后动脉）。'
    },

    UBERON_0003027: {
      id: 'UBERON_0003027',
      nameZh: '扣带皮质',
      nameEn: 'Cingulate cortex',
      latin: 'Cortex cinguli',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '环绕胼胝体背侧的弓形边缘叶皮质，桥接前额叶认知控制、疼痛情绪体验、自主神经调节与默认模式网络。',
      location: '位于大脑半球内侧面，紧贴胼胝体沟上方、扣带沟下方，纵贯额叶与顶叶内侧。',
      metrics: [
        { label: 'Brodmann 分区', value: 'BA 23, 24, 25, 29–33' },
        { label: '功能分区', value: '前(ACC) / 中 / 后(PCC)' },
        { label: '核心环路', value: 'Papez 环路 / 突显网络' },
        { label: '主供血', value: 'ACA 胼周动脉' }
      ],
      functions: [
        '前扣带皮质（ACC）负责冲突监测、错误检测、动机驱动与疼痛的情感维度处理',
        '膝下扣带区（BA 25）深度参与情绪效价与内脏自主神经调节',
        '后扣带皮质（PCC）是默认模式网络（DMN）核心节点，参与自传体记忆与自我参照思维'
      ],
      physiology: '扣带束将前额叶、扣带皮质与海马旁回连成经典 Papez 环路。背侧 ACC 在任务出现冲突时增强放电，招募背外侧前额叶加强认知控制。',
      bloodSupply: '大脑前动脉的胼周动脉及胼缘动脉；后部部分获大脑后动脉供血。',
      innervation: '与丘脑前核、杏仁核、前额叶、脑岛及海马结构广泛双向投射。',
      histology: '属中皮质（异源皮质与新皮质过渡区），前扣带皮质第 V 层含特化的纺锤形 von Economo 神经元。',
      relatedIds: ['UBERON_0000451', 'UBERON_0002421', 'UBERON_0001876', 'UBERON_0001897'],
      clinicalSummary: '双侧前扣带皮质损害可导致无动性缄默；膝下扣带皮质是难治性抑郁症深部脑刺激（DBS）研究靶区。',
      pathologies: [
        { name: '无动性缄默 (Akinetic mutism)', note: '双侧内侧额叶/ACC 受损致患者清醒但缺乏自发动作与言语驱动。' },
        { name: '慢性疼痛情绪失调与抑郁', note: 'ACC 过度敏化放大疼痛厌恶体验，BA 25 代谢异常见于重度抑郁。' }
      ],
      diagnostics: '静息态 fMRI（评估默认模式与突显网络）、FDG-PET、矢状位结构 MRI。'
    },

    UBERON_0002421: {
      id: 'UBERON_0002421',
      nameZh: '海马结构',
      nameEn: 'Hippocampal formation',
      latin: 'Formatio hippocampi',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      summary: '内侧颞叶核心的弓形古皮质结构（含海马本体、齿状回与下托），是将短期经历巩固为长期陈述性记忆及构建空间认知地图的关键中枢。',
      location: '位于侧脑室下角底壁与内侧壁，沿颞叶内侧向后上方延伸移行于穹窿脚。',
      metrics: [
        { label: '单侧体积', value: '≈ 3.0–3.5 cm³' },
        { label: '经典回路', value: '三突触环路 (EC→DG→CA3→CA1)' },
        { label: '节律特征', value: 'Theta 波 (4–8 Hz)' },
        { label: '主供血', value: '脉络膜前动脉 / PCA' }
      ],
      functions: [
        '将新获取的情景记忆与语义信息编码并经系统巩固转移至新皮质长期储存',
        '位置细胞（Place cells）与内嗅网格细胞协同编码空间导航认知地图',
        '齿状回颗粒下区保留成人期神经发生能力，参与模式分离与应激反馈抑制'
      ],
      physiology: '信息经内嗅皮质穿通纤维进入齿状回（模式分离），经苔藓纤维至 CA3（自联想网络），再经 Schaffer 侧支至 CA1 并经下托输出。NMDA 受体介导的长时程增强（LTP）是突触记忆编码的核心机制。',
      bloodSupply: '大脑后动脉海马支及脉络膜前动脉；CA1 区对缺氧缺血高度敏感（Sommer 易损区）。',
      innervation: '经穹窿投射至乳头体及隔核；接收内侧隔核胆碱能输入驱动 theta 节律。',
      histology: '典型三层古皮质（分子层、锥体细胞层、多形细胞层），齿状回与海马角呈双“C”形互相嵌合。',
      relatedIds: ['UBERON_0001954', 'UBERON_0001876', 'UBERON_0003027', 'UBERON_0001871'],
      clinicalSummary: '双侧海马切除或严重损害引起严重的顺行性遗忘（无法形成新的长期陈述性记忆），但程序性技能学习仍保留。',
      pathologies: [
        { name: '阿尔茨海默病早期萎缩', note: '内嗅皮质与海马 CA1/下托最早受累，临床以近记忆力减退为首发表现。' },
        { name: '海马硬化与内侧颞叶癫痫', note: '神经元脱失伴胶质增生，MRI 见海马体积缩小与 FLAIR 高信号。' },
        { name: '缺氧性脑病选择性损伤', note: '心搏骤停后 CA1 锥体细胞因兴奋性毒性最先发生迟发性坏死。' }
      ],
      diagnostics: '斜冠状位高分辨海马 MRI（MTA 视觉评分）、情景记忆量表（RAVLT/MoCA 延迟回忆）。'
    },

    UBERON_0001954: {
      id: 'UBERON_0001954',
      nameZh: '海马角 (Ammon 角)',
      nameEn: "Ammon's horn",
      latin: 'Cornu Ammonis (CA1–CA3)',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      aliasOf: 'UBERON_0002421',
      summary: '海马本体呈羊角状卷曲的锥体细胞亚区集合（CA1、CA2、CA3），承担记忆联想补全、时序编码与向皮质输出的精密计算。',
      location: '构成海马结构的核心卷曲部，嵌合于齿状回门部与下托之间。',
      metrics: [
        { label: '主要亚区', value: 'CA1 / CA2 / CA3' },
        { label: '关键突触', value: 'Schaffer 侧支 (CA3→CA1)' },
        { label: '缺血易损区', value: 'CA1 (Sommer 区)' },
        { label: '神经递质', value: '谷氨酸 (NMDA/AMPA)' }
      ],
      functions: [
        'CA3 区凭借丰富递归侧支实现“模式补全”，由残缺线索唤起完整记忆',
        'CA2 区特化于社会识别记忆与抗缺血应激保护',
        'CA1 区整合直接内嗅输入与 CA3 检索信号，比较新旧预期并输出至下托与新皮质'
      ],
      physiology: 'CA3→CA1 突触是神经科学中研究最深入的 Hebbian 长时程增强（LTP）模型；静息与慢波睡眠期的尖波涟漪（SWRs, 150–250 Hz）驱动记忆回放与巩固。',
      bloodSupply: '大脑后动脉海马动脉微血管弓；CA1 区毛细血管网相对稀疏且谷氨酸受体密度高。',
      innervation: '接收齿状回苔藓纤维、内嗅皮质直接投射及基底前脑乙酰胆碱能调制。',
      histology: '致密排列的大型锥体神经元带，CA3 锥体细胞胞体最大并具棘状突起（thorny excrescences）。',
      relatedIds: ['UBERON_0002421', 'UBERON_0001876', 'UBERON_0001871'],
      clinicalSummary: 'CA1 与 CA3 的选择性神经元缺失是海马硬化、缺氧后遗忘症及神经退行性痴呆的关键病理标志。',
      pathologies: [
        { name: 'ILAE 1 型海马硬化', note: 'CA1 与 CA4 区域显著神经元丢失，是药物难治性颞叶癫痫最常见病理类型。' },
        { name: '短暂性全面遗忘 (TGA)', note: '可逆性 CA1 点状弥散受限（MRI DWI）导致数小时急性顺行性遗忘。' }
      ],
      diagnostics: '7T/3T 高分辨海马亚区 MRI、DWI 序列（TGA 发病 24–72 小时检出 CA1 点状高信号）。'
    },

    UBERON_0001876: {
      id: 'UBERON_0001876',
      nameZh: '杏仁核',
      nameEn: 'Amygdala',
      latin: 'Corpus amygdaloideum',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      summary: '位于颞叶内侧前部的杏仁状皮质下核团复合体，是恐惧条件反射、威胁侦测、情绪效价赋予与情绪记忆强化的核心中枢。',
      location: '紧邻海马头前方、侧脑室下角尖端前上方，深埋于颞叶钩回深面。',
      metrics: [
        { label: '单侧体积', value: '≈ 1.4–1.8 cm³' },
        { label: '主要核群', value: '基底外侧 / 中央 / 皮质内侧' },
        { label: '核心通路', value: '终纹 / 腹侧杏仁核传出路' },
        { label: '主供血', value: '脉络膜前动脉' }
      ],
      functions: [
        '基底外侧核群（BLA）接收多模态感觉与前额叶信息，建立刺激与情绪价值的联想',
        '中央核（CeA）驱动下丘脑、导水管周围灰质与脑干，触发冻结、心率加快及 HPA 轴应激反应',
        '通过投射至海马强化具情绪显著性事件的长期记忆巩固'
      ],
      physiology: '威胁刺激可经“丘脑→杏仁核”快速低通路在数十毫秒内引发警觉反应，同时经“丘脑→感觉皮质→前额叶→杏仁核”精细高通路进行情境评估与恐惧消退调控。',
      bloodSupply: '颈内动脉分支脉络膜前动脉为主，部分来自大脑中动脉深穿支。',
      innervation: '与腹内侧前额叶（vmPFC）、海马、下丘脑、蓝斑核及脑干自主神经核双向联系。',
      histology: '基底外侧核呈类皮质谷氨酸能神经元构筑；中央核与内侧核呈类纹状体 GABA 能投射神经元构筑。',
      relatedIds: ['UBERON_0002421', 'UBERON_0000451', 'UBERON_0001898', 'UBERON_0002148'],
      clinicalSummary: '杏仁核过度活跃与焦虑障碍、创伤后应激障碍（PTSD）密切相关；双侧破坏则引起情绪淡漠与恐惧缺失。',
      pathologies: [
        { name: 'Klüver-Bucy 综合征', note: '双侧前颞叶与杏仁核损伤引起温顺无惧、口部探索倾向、视觉失认与性行为异常。' },
        { name: 'PTSD 与焦虑障碍', note: '前额叶对杏仁核的自上而下抑制减弱，致恐惧消退困难与过度警觉。' }
      ],
      diagnostics: '结构与功能 MRI（情绪面孔范式激活）、神经精神评估量表。'
    },

    UBERON_0001873: {
      id: 'UBERON_0001873',
      nameZh: '尾状核',
      nameEn: 'Caudate nucleus',
      latin: 'Nucleus caudatus',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '基底节背侧纹状体的“C”形弓状核团，与前额叶深度互联，主导目标导向行为、认知灵活性、程序性习惯形成与眼动控制。',
      location: '环绕丘脑外侧缘及侧脑室壁，分为头（突入侧脑室前角外侧壁）、体与尾（沿下角顶前行至杏仁核）。',
      metrics: [
        { label: '解剖分区', value: '头 / 体 / 尾' },
        { label: '主要神经元', value: '棘状投射神经元 (MSN 95%)' },
        { label: '主要递质', value: 'GABA / 多巴胺调制' },
        { label: '主供血', value: 'Heubner 返动脉 / 豆纹动脉' }
      ],
      functions: [
        '构成联想型皮质-基底节-丘脑环路，参与规则切换、计划执行与奖励学习',
        '与壳核共同组成新纹状体，是基底节接收大脑皮质兴奋性输入的主要门户',
        '参与随意扫视眼动启动与行为动作的时空门控'
      ],
      physiology: '尾状核 GABA 能中型多棘神经元（MSN）分为表达 D1 受体的直接通路（促进动作/认知释放）与表达 D2 受体的间接通路（抑制竞争性行为），受黑质致密部多巴胺精密平衡。',
      bloodSupply: '大脑前动脉的 Heubner 返动脉（尾状核头前下部）及大脑中动脉外侧豆纹动脉（体部及上部）。',
      innervation: '接收广泛额顶联合皮质谷氨酸输入与黑质致密部多巴胺输入，投射至苍白球与黑质网状部。',
      histology: '由纹状体小体（striosome）与基质（matrix）交错构成的功能镶嵌结构。',
      relatedIds: ['UBERON_0001874', 'UBERON_0001875', 'UBERON_0002038', 'UBERON_0001882'],
      clinicalSummary: '尾状核头选择性萎缩是亨廷顿病最具特征性的神经影像学表现。',
      pathologies: [
        { name: '亨廷顿病 (HD)', note: '常染色体显性 HTT 基因 CAG 重复扩增致尾状核神经元变性，MRI 见侧脑室前角呈“盒状扩大”，临床见舞蹈症与认知/精神退化。' },
        { name: '强迫症 (OCD) 环路亢进', note: '眶额叶-尾状核-丘脑环路过度活跃与反复侵入思维及强迫动作相关。' }
      ],
      diagnostics: '头颅 MRI 测量双尾状核径与脑室比值（bicaudate ratio）；基因检测（HD）。'
    },

    UBERON_0001874: {
      id: 'UBERON_0001874',
      nameZh: '壳核',
      nameEn: 'Putamen',
      latin: 'Putamen',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '基底节豆状核的外侧大部，与尾状核共组背侧纹状体，主要接收运动与躯体感觉皮质输入，精密调控随意运动的幅度、速度与肌张力。',
      location: '位于岛叶皮质深面、外囊内侧，内侧借外髓板与苍白球相贴，前下方与尾状核头相连。',
      metrics: [
        { label: '解剖归属', value: '豆状核外侧 / 纹状体' },
        { label: '主要输入', value: '运动皮质 / 黑质 (SNc)' },
        { label: '神经递质', value: 'GABA (受 DA/ACh 调制)' },
        { label: '主供血', value: '外侧豆纹动脉 (MCA)' }
      ],
      functions: [
        '调控随意运动的启动流畅度、动作幅度、节律与肌张力平衡',
        '参与运动技能的程序化习得与自动化习惯执行',
        '与苍白球协同筛选目标动作并抑制多余不自主运动'
      ],
      physiology: '黑质致密部经黑质纹状体束向壳核释放多巴胺：多巴胺兴奋 D1 直接通路、抑制 D2 间接通路，总体促进丘脑-皮质运动兴奋。当壳核多巴胺耗竭时，抑制过度占优，导致运动迟缓与强直。',
      bloodSupply: '大脑中动脉外侧豆纹动脉（Charcot 脑出血动脉）垂直穿入，易受高血压微动脉瘤累及。',
      innervation: '接收初级运动/前运动/躯体感觉皮质谷氨酸输入与黑质致密部多巴胺输入；投射至苍白球内外侧部。',
      histology: '密集的 GABA 能中型多棘神经元与大型无棘胆碱能中间神经元构成精密局部微环路。',
      relatedIds: ['UBERON_0001873', 'UBERON_0001875', 'UBERON_0002038', 'UBERON_0001870'],
      clinicalSummary: '壳核是高血压性脑出血最常见的解剖部位，也是帕金森病多巴胺耗竭最早且最显著的纹状体亚区。',
      pathologies: [
        { name: '高血压性壳核出血', note: '豆纹动脉破裂常波及邻近内囊，突发对侧“三偏”征（偏瘫、偏身感觉障碍、偏盲）。' },
        { name: '帕金森病 (PD)', note: '后部壳核多巴胺能神经末梢显著丢失，引起运动迟缓、铅管/齿轮样肌强直与静止性震颤。' }
      ],
      diagnostics: '急诊头颅 CT 迅速识别壳核高密度血肿；DAT-SPECT（多巴胺转运体显像）评估纹状体多巴胺末梢完整性。'
    },

    UBERON_0001875: {
      id: 'UBERON_0001875',
      nameZh: '苍白球',
      nameEn: 'Globus pallidus',
      latin: 'Globus pallidus',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '豆状核的内侧部分，分为外侧部（GPe）与内侧部（GPi），是基底节向丘脑发送抑制性输出以门控运动释放的最终中继核心。',
      location: '位于壳核内侧、内囊膝部与后肢外侧，因富含大量穿行有髓纤维而在新鲜切面呈苍白色。',
      metrics: [
        { label: '解剖亚区', value: '外侧部 (GPe) / 内侧部 (GPi)' },
        { label: '神经递质', value: 'GABA (高基线紧张性放电)' },
        { label: '核心输出', value: 'GPi → 丘脑 VA/VL 核' },
        { label: '主供血', value: '脉络膜前动脉 / 豆纹动脉' }
      ],
      functions: [
        'GPi 持续对丘脑运动核团施加紧张性 GABA 抑制，像“刹车”一样防止不自主运动',
        '直接通路激活时瞬时抑制 GPi（去抑制），使丘脑得以兴奋运动皮质以启动目标动作',
        'GPe 经丘脑底核（STN）调节间接通路，强化对非目标动作的抑制'
      ],
      physiology: '苍白球神经元静息状态下保持 60–80 Hz 的高频率自发放电。直接通路通过短暂暂停 GPi 放电为特定动作打开“时间窗”，实现精准的动作选择。',
      bloodSupply: '脉络膜前动脉（主要供应 GPi）及大脑中动脉豆纹动脉（供应 GPe）。',
      innervation: '接收纹状体（尾状核/壳核）与丘脑底核输入；GPi 经豆状襻与豆状束投射至丘脑腹前/腹外侧核。',
      histology: '大型长树突 GABA 能神经元，被密集的有髓传出纤维包裹。',
      relatedIds: ['UBERON_0001874', 'UBERON_0001873', 'UBERON_0002038', 'UBERON_0001897'],
      clinicalSummary: '苍白球对一氧化碳中毒与缺氧高度易损，同时 GPi 也是帕金森病与肌张力障碍深部脑刺激（DBS）的核心外科靶点。',
      pathologies: [
        { name: '一氧化碳中毒双侧苍白球坏死', note: '急性中毒后 MRI 可见双侧苍白球对称性 T2/FLAIR 高信号，伴迟发性帕金森综合征。' },
        { name: '肌张力障碍与帕金森异动症', note: 'GPi 异常节律性放电导致异常姿势与扭转痉挛，GPi-DBS 可有效改善。' }
      ],
      diagnostics: '脑 MRI（T2/FLAIR/SWI 评估铁沉积及双侧苍白球病变）；立体定向微电极记录（DBS 术中）。'
    },

    UBERON_0001882: {
      id: 'UBERON_0001882',
      nameZh: '伏隔核',
      nameEn: 'Nucleus accumbens',
      latin: 'Nucleus accumbens septi',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '腹侧纹状体的核心核团，位于尾状核头与壳核前下融合处，是大脑奖赏、动机激励、愉悦预期与强化学习的中心节点。',
      location: '坐落于内囊前肢下方、透明隔外侧，分为核心部（Core）与外壳部（Shell）。',
      metrics: [
        { label: '解剖归属', value: '腹侧纹状体' },
        { label: '亚区划分', value: 'Core (运动执行) / Shell (边缘奖赏)' },
        { label: '核心通路', value: '中脑边缘多巴胺通路 (VTA→NAc)' },
        { label: '主供血', value: 'Heubner 返动脉 (ACA)' }
      ],
      functions: [
        '编码奖赏预测误差与激励显著性（“想要”的驱动力）',
        '整合来自前额叶、海马与杏仁核的情境情绪信号并转化为趋近行为',
        '在自然奖赏（饮食、社交）与成瘾物质的强化学习中起关键作用'
      ],
      physiology: '腹侧被盖区（VTA）多巴胺神经元在出现超出预期的奖赏线索时向伏隔核爆发式释放多巴胺，通过改变 D1/D2 中型多棘神经元突触可塑性强化趋利行为。',
      bloodSupply: '大脑前动脉的 Heubner 返动脉与前穿质细小分支。',
      innervation: '接收 VTA 多巴胺投射，以及 vmPFC、杏仁核基底外侧核、海马下托的谷氨酸投射；输出至腹侧苍白球。',
      histology: '与背侧纹状体类似，以 GABA 能中型多棘神经元为主，富含阿片受体与多巴胺受体。',
      relatedIds: ['UBERON_0001873', 'UBERON_0000451', 'UBERON_0001876', 'UBERON_0002038'],
      clinicalSummary: '伏隔核突触可塑性劫持是物质成瘾与复吸的共同神经机制，其功能低下则与抑郁症快感缺失密切相关。',
      pathologies: [
        { name: '药物与行为成瘾', note: '成瘾物质引发伏隔核非生理性大幅多巴胺飙升，驱动强迫性觅药与线索诱发复吸。' },
        { name: '快感缺失 (Anhedonia)', note: '重度抑郁症与精神分裂症中奖赏预期信号钝化，表现为动机与愉悦体验减退。' }
      ],
      diagnostics: '奖赏延迟任务 fMRI、多巴胺受体 PET 显像（科研及临床评估）。'
    },

    UBERON_0001894: {
      id: 'UBERON_0001894',
      nameZh: '间脑',
      nameEn: 'Diencephalon',
      latin: 'Diencephalon',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '位于端脑与中脑之间的深部中线脑区，由丘脑、下丘脑、上丘脑（含松果体）与底丘脑构成，总控感觉中继、内环境稳态、内分泌与节律。',
      location: '环绕第三脑室左右侧壁与底壁，上方被大脑半球与胼胝体覆盖，下方无缝衔接中脑。',
      metrics: [
        { label: '四大亚部', value: '丘脑 / 下丘脑 / 上丘脑 / 底丘脑' },
        { label: '中央脑室', value: '第三脑室' },
        { label: '胚胎来源', value: '前脑泡后部' },
        { label: '主供血', value: 'Willis 环深穿支 / PCA' }
      ],
      functions: [
        '丘脑作为除嗅觉外所有感觉信息进入大脑皮质的必经门户与门控站',
        '下丘脑与垂体轴维持体温、摄食、水盐平衡、自主神经与内分泌稳态',
        '上丘脑松果体调控昼夜节律；底丘脑核参与基底节运动制动调控'
      ],
      physiology: '间脑将来自脑干与脊髓的躯体、内脏与唤醒信号整合分发至整个新皮质与边缘系统，是维持意识觉醒水平与机体稳态的核心枢轴。',
      bloodSupply: '大脑后动脉丘脑穿动脉、丘脑膝状体动脉、脉络膜后动脉及后交通动脉穿支。',
      innervation: '与大脑皮质全叶、基底节、边缘系统、脑干网状结构及脊髓自主中枢广泛互联。',
      histology: '由高度分化的灰质核团群与致密白质纤维板（如内髓板、丘脑辐射）交织而成。',
      relatedIds: ['UBERON_0001897', 'UBERON_0001898', 'UBERON_0001905', 'UBERON_0000007'],
      clinicalSummary: '间脑深部微小穿支卒中或肿瘤即可引起意识障碍、内分泌紊乱、感觉异常或运动失调等显著临床综合征。',
      pathologies: [
        { name: 'Percheron 动脉梗死', note: '单干变异血管闭塞致双侧旁正中丘脑/中脑梗死，表现为突发昏迷、垂直凝视麻痹与记忆障碍。' },
        { name: 'Wernicke 脑病', note: '维生素 B1 缺乏累及乳头体与第三脑室周围灰质，呈眼肌麻痹、共济失调与意识错乱三联征。' }
      ],
      diagnostics: '头颅 MRI（轴位/冠状位 FLAIR 与 DWI 对双侧间脑对称病变极敏感）。'
    },

    UBERON_0001897: {
      id: 'UBERON_0001897',
      nameZh: '丘脑',
      nameEn: 'Thalamus',
      latin: 'Thalamus',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '间脑体积最大的卵圆形对称灰质核团复合体，是感觉中继、运动反馈整合、睡眠-觉醒节律与皮质注意门控的总枢纽。',
      location: '成对位于第三脑室两侧、内囊后肢内侧，左右丘脑间常借丘脑间粘合相连。',
      metrics: [
        { label: '前后径', value: '≈ 3.0–3.5 cm' },
        { label: '主要核群', value: '前核 / 内侧核 / 外侧核 / 膝状体' },
        { label: '睡眠特征波', value: '睡眠纺锤波 (12–14 Hz)' },
        { label: '主供血', value: 'PCA 穿支 / 后交通动脉' }
      ],
      functions: [
        '特异中继核：VPL/VPM（躯体感觉）、LGN（视觉）、MGN（听觉）、VA/VL（基底节与小脑运动反馈）',
        '联合核（背内侧核 MD、丘脑枕）协调高级认知、注意聚焦与皮质-皮质通信',
        '丘脑网状核（TRN）作为抑制性“闸门”调控感觉过滤与睡眠纺锤波产生'
      ],
      physiology: '丘脑中继神经元具两种放电模式：觉醒期呈“紧张性线性传递模式”精确忠实传递感觉信息；非快速眼动睡眠期切换为“爆发振荡模式”，在丘脑网状核起搏下阻断外界感觉干扰。',
      bloodSupply: '大脑后动脉丘脑穿动脉、丘脑膝状体动脉、脉络膜后动脉及后交通动脉结节丘脑动脉。',
      innervation: '几乎每个丘脑核团均与特定大脑皮质区形成严密的双向丘脑-皮质环路。',
      histology: '内髓板呈“Y”形将其分为前核群、内侧核群与外侧核群；外被 GABA 能丘脑网状核。',
      relatedIds: ['UBERON_0001894', 'UBERON_0000956', 'UBERON_0001872', 'UBERON_0001875'],
      clinicalSummary: '丘脑腹后核卒中可引起对侧半身感觉丧失，并在数周后演变为剧烈难治的丘脑痛。',
      pathologies: [
        { name: 'Dejerine-Roussy 综合征（丘脑痛）', note: '丘脑膝状体动脉梗死致对侧偏身感觉减退，继发自发性灼痛与触诱发痛。' },
        { name: '致死性家族性失眠 (FFI)', note: '朊蛋白病选择性破坏丘脑前腹侧核与背内侧核，致顽固性失眠与自主神经衰竭。' }
      ],
      diagnostics: '高分辨 MRI（识别腔隙性丘脑梗死）、体感诱发电位（SSEP）、多导睡眠监测（PSG）。'
    },

    UBERON_0001898: {
      id: 'UBERON_0001898',
      nameZh: '下丘脑',
      nameEn: 'Hypothalamus',
      latin: 'Hypothalamus',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '体积极小却掌管生命稳态的总指挥中心，通过垂体-内分泌轴与自主神经下行通路精确调节体温、摄食、水盐平衡、昼夜节律与应激反应。',
      location: '位于丘脑前下方、第三脑室侧壁下部与底壁，前方邻视交叉，下方经漏斗柄连接垂体。',
      metrics: [
        { label: '重量', value: '≈ 4 g (占脑重 0.3%)' },
        { label: '关键核团', value: '视交叉上核 / 室旁核 / 弓状核' },
        { label: '生物钟中枢', value: '视交叉上核 (SCN)' },
        { label: '内分泌轴', value: 'HPA / HPT / HPG / GH' }
      ],
      functions: [
        '视交叉上核（SCN）接收视网膜光信号，同步全身 24 小时昼夜节律',
        '视上核与室旁核合成抗利尿激素（ADH）与催产素，经神经垂体释放调节水盐平衡',
        '弓状核与外侧/腹内侧核整合瘦素、胃饥饿素与血糖信号调控食欲与能量代谢',
        '视前区与后核分别主导散热与产热，维持核心体温约 37.0°C'
      ],
      physiology: '下丘脑神经元分泌促激素释放/抑制激素（CRH、TRH、GnRH、GHRH、生长抑素、多巴胺），经垂体门脉系统精准调控腺垂体；同时发出下行纤维至脑干与脊髓交感/副交感节前神经元。',
      bloodSupply: 'Willis 环（前交通动脉、大脑前动脉、后交通动脉、垂体上动脉）密集微血管网，部分区域缺乏完整血脑屏障以直接感知血液渗透压与激素水平。',
      innervation: '与边缘系统（杏仁核、海马）、脑干孤束核及视网膜（视网膜下丘脑束）双向联通。',
      histology: '由十余个边界清晰的特化神经内分泌与自主调节核团构成。',
      relatedIds: ['UBERON_0000007', 'UBERON_0001894', 'UBERON_0001905', 'UBERON_0001876'],
      clinicalSummary: '下丘脑病变（如颅咽管瘤、炎症或创伤）可引发尿崩症、体温失调、嗜睡、病态肥胖及多轴内分泌功能减退。',
      pathologies: [
        { name: '中枢性尿崩症', note: '视上核/室旁核或垂体柄受损致 ADH 分泌不足，表现为极度多尿与低渗尿。' },
        { name: '发作性睡病 1 型', note: '外侧下丘脑食欲素（Orexin/Hypocretin）神经元选择性丢失，致不可抗拒日间嗜睡与猝倒。' }
      ],
      diagnostics: '鞍区增强 MRI、禁水加压素试验、垂体-靶腺激素全套检测、脑脊液食欲素测定。'
    },

    UBERON_0001905: {
      id: 'UBERON_0001905',
      nameZh: '松果体',
      nameEn: 'Pineal body',
      latin: 'Glandula pinealis (Epiphysis cerebri)',
      system: 'endocrine',
      systemZh: '内分泌系统',
      plates: ['brain'],
      summary: '位于上丘脑后部中线的松果状神经内分泌腺，在暗环境下合成并分泌褪黑素，向全身组织传递昼夜光暗时间信号。',
      location: '坐落于第三脑室后顶、中脑四叠体上丘之间的凹陷内，位于大脑大静脉下方。',
      metrics: [
        { label: '大小', value: '≈ 5–8 mm' },
        { label: '重量', value: '≈ 100–150 mg' },
        { label: '主要激素', value: '褪黑素 (Melatonin)' },
        { label: '血脑屏障', value: '无 (室周器官)' }
      ],
      functions: [
        '响应暗信号将色氨酸经 5-羟色胺转化为褪黑素并直接释放入血与脑脊液',
        '协助视交叉上核校准睡眠-觉醒周期与季节性节律',
        '分泌具有抗氧化与细胞保护特性的吲哚胺衍生物'
      ],
      physiology: '光照抑制通路为多突触路径：视网膜内源光敏神经节细胞 → 下丘脑视交叉上核（SCN） → 室旁核 → 脊髓上胸段侧角 → 颈上神经节交感节后纤维 → 松果体 β1 受体。黑暗时交感释放去甲肾上腺素激活 AANAT 限速酶，驱动褪黑素夜间峰分泌。',
      bloodSupply: '大脑后动脉分支脉络膜后内侧动脉，血流量极丰富（单位重量仅次于肾脏）。',
      innervation: '主要受颈上神经节发出的交感节后去甲肾上腺素能纤维支配。',
      histology: '由松果体实质细胞（pinealocytes）与星形胶质细胞构成；成年后常出现钙化灶（脑砂 corpora arenacea），在 CT 上呈天然中线解剖标志。',
      relatedIds: ['UBERON_0001898', 'UBERON_0001894', 'UBERON_0000007'],
      clinicalSummary: '松果体区肿瘤可压迫中脑导水管引发梗阻性脑积水，并压迫中脑顶盖导致典型的 Parinaud 综合征。',
      pathologies: [
        { name: 'Parinaud 综合征（背侧中脑综合征）', note: '松果体区肿瘤压迫上丘及后连合，表现为向上凝视麻痹、瞳孔光-近反射分离与会聚退缩性眼震。' },
        { name: '松果体生殖细胞瘤', note: '好发于青少年中线区，常致脑积水、头痛及早熟或发育异常。' }
      ],
      diagnostics: '头颅 CT（钙化移位提示占位效应）、鞍区及松果体区增强 MRI、脑脊液 AFP/β-hCG 检测。'
    },

    UBERON_0002038: {
      id: 'UBERON_0002038',
      nameZh: '黑质',
      nameEn: 'Substantia nigra',
      latin: 'Substantia nigra',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '中脑腹侧富含神经黑色素的深色带状核团，由致密部（SNc，多巴胺能）与网状部（SNr，GABA 能）组成，是调节运动启动与流畅性的关键中枢。',
      location: '横亘于中脑大脑脚底与中脑被盖之间，左右对称分布。',
      metrics: [
        { label: '解剖分区', value: '致密部 (SNc) / 网状部 (SNr)' },
        { label: '核心递质', value: '多巴胺 (SNc) / GABA (SNr)' },
        { label: '特征色素', value: '神经黑色素 (Neuromelanin)' },
        { label: '主供血', value: '大脑后动脉 / 基底动脉穿支' }
      ],
      functions: [
        '黑质致密部（SNc）经黑质纹状体束向尾状核与壳核提供多巴胺，平衡直接/间接运动通路',
        '黑质网状部（SNr）与 GPi 同源，作为基底节主要输出核团抑制上丘与丘脑，精细控制扫视眼动与头颈运动',
        '参与动作时间编码与基于奖赏的运动习惯习得'
      ],
      physiology: 'SNc 多巴胺神经元具有极高代谢需求与广布的无髓轴突分支，其胞体内多巴胺氧化副产物聚合成神经黑色素，使标本肉眼呈深黑色。',
      bloodSupply: '大脑后动脉（P1 段）脚间穿支与脉络膜后动脉分支。',
      innervation: '接收纹状体与苍白球外侧部抑制性输入及丘脑底核兴奋性输入；SNc 上行投射至背侧纹状体。',
      histology: '致密部神经元胞体大、含丰富神经黑色素颗粒；帕金森病可见胞内嗜酸性 Lewy 小体（α-突触核蛋白聚集）。',
      relatedIds: ['UBERON_0001874', 'UBERON_0001873', 'UBERON_0001875', 'UBERON_0002148'],
      clinicalSummary: '黑质致密部多巴胺神经元丧失超过 50–70% 时即出现帕金森病典型运动症状。',
      pathologies: [
        { name: '帕金森病 (Parkinson Disease)', note: '黑质神经黑色素褪色伴 Lewy 小体沉积，致静止性震颤、运动迟缓、肌强直与姿势步态障碍。' },
        { name: '药物性帕金森综合征', note: '多巴胺 D2 受体拮抗剂（如典型抗精神病药）阻断黑质纹状体通路引发可逆性锥体外系症状。' }
      ],
      diagnostics: '神经黑色素敏感 MRI（NM-MRI）与 SWI 评估“燕尾征”消失；DAT-SPECT 显像；左旋多巴负荷试验。'
    },

    UBERON_0002148: {
      id: 'UBERON_0002148',
      nameZh: '蓝斑核',
      nameEn: 'Locus ceruleus',
      latin: 'Locus coeruleus',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '脑桥背侧第四脑室底外侧缘的微小蓝灰色核团，是中枢神经系统去甲肾上腺素（NE）最主要的来源，主宰觉醒警觉、注意增益与应激反应。',
      location: '成对位于脑桥上部背盖、第四脑室菱形窝外上角深面，因神经元含神经黑色素而呈淡青蓝色。',
      metrics: [
        { label: '单侧神经元数', value: '≈ 15,000–25,000' },
        { label: '核心递质', value: '去甲肾上腺素 (NE)' },
        { label: '投射范围', value: '全脑皮质 / 海马 / 小脑 / 脊髓' },
        { label: '主供血', value: '基底动脉脑桥支 / SCA' }
      ],
      functions: [
        '维持清醒觉醒状态，其活动在清醒高警觉时最强，在 REM 睡眠期几乎完全静默',
        '通过“紧张性/时相性”两种放电模式动态权衡注意聚焦（开发）与环境探索',
        '在急性应激下协同杏仁核与下丘脑启动交感警觉并增强情绪记忆编码'
      ],
      physiology: '尽管细胞数仅数万，单个蓝斑核神经元的高度分枝轴突可覆盖整个新皮质与边缘系统，通过调节皮质神经元信噪比来放大显著刺激。',
      bloodSupply: '基底动脉长旋支与小脑上动脉（SCA）穿支。',
      innervation: '接收前额叶、下丘脑食欲素神经元及延髓旁巨细胞核输入；广泛投射至全脑与脊髓背角（下行痛觉调制）。',
      histology: '密集的含色素儿茶酚胺能大神经元，表达酪氨酸羟化酶（TH）与多巴胺 β-羟化酶（DBH）。',
      relatedIds: ['UBERON_0000451', 'UBERON_0001876', 'UBERON_0002038', 'UBERON_0001896'],
      clinicalSummary: '蓝斑核是阿尔茨海默病 tau 病理与帕金森病 α-突触核蛋白病理最早累及的脑干核团之一，且是右美托咪定等 α2 激动剂镇静药物的作用核心。',
      pathologies: [
        { name: '神经退行性疾病前驱受累', note: 'AD 与 PD 早期即见蓝斑核退变，表现为 REM 睡眠行为障碍、注意力下降与抑郁。' },
        { name: '创伤后应激障碍与惊恐发作', note: '蓝斑核去甲肾上腺素系统过度反应导致惊跳反射亢进与噩梦（哌唑嗪 α1 阻滞剂有效）。' }
      ],
      diagnostics: '神经黑色素敏感 MRI（LC-MRI）定量评估信号对比度；瞳孔直径动态监测可作为 LC 活动无创指标。'
    },

    UBERON_0001896: {
      id: 'UBERON_0001896',
      nameZh: '延髓',
      nameEn: 'Medulla oblongata',
      latin: 'Medulla oblongata (Myelencephalon)',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '脑干最下端连接脑桥与脊髓的生命中枢，直接控制自主呼吸节律、血压与心率反射、吞咽、咳嗽与呕吐，同时是皮质脊髓束交叉所在。',
      location: '位于枕骨大孔上方、颅后窝斜坡背侧，上接脑桥延髓沟，下续第一颈髓节段。',
      metrics: [
        { label: '长度', value: '≈ 2.8–3.2 cm' },
        { label: '关联脑神经', value: 'CN IX, X, XI, XII' },
        { label: '核心生命核团', value: '孤束核 / 疑核 / 前包钦格复合体' },
        { label: '主供血', value: '椎动脉 / PICA / 脊髓前动脉' }
      ],
      functions: [
        '前包钦格复合体（pre-Bötzinger complex）与背/腹侧呼吸组产生并维持基本呼吸节律',
        '孤束核与延髓头端腹外侧区（RVLM）整合压力感受器反射，实时调控心率与外周血管阻力',
        '锥体交叉处约 85–90% 的皮质脊髓束纤维交叉至对侧；薄束核/楔束核中继深感觉并交叉形成内侧丘系'
      ],
      physiology: '延髓在极小横截面内密布长传导束与 IX–XII 对脑神经核，其外侧区与内侧区由不同血管分支独立供血，形成解剖定位极精准的交叉性脑干卒中综合征。',
      bloodSupply: '内侧部由椎动脉分支与脊髓前动脉供血；背外侧部由小脑后下动脉（PICA）及椎动脉供血。',
      innervation: '发出舌咽神经（IX）、迷走神经（X）、副神经（XI）及舌下神经（XII），并构成上下行传导总干道。',
      histology: '腹侧具明显锥体与下橄榄核，背侧下部为薄/楔束结节，上部敞开构成第四脑室底下半部。',
      relatedIds: ['UBERON_0002240', 'UBERON_0002037', 'UBERON_0002148', 'UBERON_0001894'],
      clinicalSummary: '延髓是呼吸与循环的最后防线，枕骨大孔脑疝压迫延髓可致呼吸骤停；小血管闭塞则表现为经典延髓综合征。',
      pathologies: [
        { name: 'Wallenberg 综合征（延髓背外侧综合征）', note: 'PICA 或椎动脉闭塞致眩晕、吞咽困难/声嘶、同侧 Horner 征与面部痛温觉丧失、对侧躯干痛温觉丧失及同侧共济失调。' },
        { name: 'Dejerine 综合征（延髓内侧综合征）', note: '脊髓前动脉闭塞致同侧舌肌瘫痪（伸舌偏向病灶侧）、对侧偏瘫及深感觉丧失。' }
      ],
      diagnostics: '薄层脑干 DWI-MRI（常需 24–48h 复查以防假阴性）、椎基底动脉 CTA/MRA。'
    },

    UBERON_0002037: {
      id: 'UBERON_0002037',
      nameZh: '小脑',
      nameEn: 'Cerebellum',
      latin: 'Cerebellum',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      summary: '位于颅后窝的“小大脑”，虽仅占全脑体积约 10%，却容纳全脑超过半数的神经元，主导运动协调、姿势平衡、误差校正、精细计时与认知平滑调制。',
      location: '居于颅后窝、脑桥与延髓背侧，上方借小脑幕与大脑枕叶分隔，由中央蚓部与左右小脑半球构成。',
      metrics: [
        { label: '重量', value: '≈ 135–150 g' },
        { label: '神经元占比', value: '≈ 全脑 70–80%' },
        { label: '小脑皮质分层', value: '3 层 (分子 / 浦肯野 / 颗粒)' },
        { label: '深部核团', value: '齿状 / 栓状 / 球状 / 顶核' }
      ],
      functions: [
        '实时比较运动指令副本与本体感觉反馈，校正动作轨迹、力度与时机（前馈内部模型）',
        '前庭小脑维持姿势平衡与前庭-眼反射（VOR）；脊髓小脑协调步态与躯干肌张力',
        '大脑小脑参与精细技能习得、言语流利度及工作记忆等非运动认知调节'
      ],
      physiology: '小脑皮质微环路高度规整：苔藓纤维经颗粒细胞平行纤维输入，攀援纤维（源自下橄榄核）传递运动误差信号；所有皮质计算最终汇聚于唯一输出细胞——GABA 能浦肯野（Purkinje）细胞，投射至深部小脑核团。',
      bloodSupply: '小脑上动脉（SCA）、小脑前下动脉（AICA）与小脑后下动脉（PICA），三者间有丰富软脑膜吻合。',
      innervation: '借小脑上、中、下三对脚分别连接中脑、脑桥与延髓；因纤维两次交叉，小脑病变引起同侧躯体共济失调。',
      histology: '表面呈致密平行的叶片状脑回（folia），切面白质呈树枝状（生命之树 arbor vitae）；皮质严格分三层。',
      relatedIds: ['UBERON_0002245', 'UBERON_0001896', 'UBERON_0001897', 'UBERON_0001870'],
      clinicalSummary: '小脑损害表现为特征性的同侧共济失调：辨距不良、意向性震颤、轮替动作笨拙、吟诗样语言与宽基醉酒步态。',
      pathologies: [
        { name: '急性小脑梗死/出血', note: '除眩晕、共济失调外，水肿易压迫第四脑室致急性梗阻性脑积水与脑干受压，属神经外科急症。' },
        { name: '酒精性小脑变性', note: '慢性酗酒与维生素 B1 缺乏优先损害小脑前蚓部，引起显著下肢与步态共济失调。' }
      ],
      diagnostics: '指鼻试验、跟膝胫试验、快复轮替试验、Romberg 征；颅后窝 MRI（优于 CT，无骨伪影干扰）。'
    },

    UBERON_0002245: {
      id: 'UBERON_0002245',
      nameZh: '小脑半球',
      nameEn: 'Cerebellar hemisphere',
      latin: 'Hemispherium cerebelli',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['male', 'brain'],
      aliasOf: 'UBERON_0002037',
      summary: '小脑蚓部左右两侧高度发达的新小脑（大脑小脑）主体，专精于同侧四肢精细运动规划、手眼协调、动作计时及高级认知情感调制。',
      location: '对称分布于小脑蚓部两侧，借小脑中脚接收来自对侧大脑皮质经脑桥核中继的庞大输入。',
      metrics: [
        { label: '功能归属', value: '新小脑 / 大脑小脑' },
        { label: '主要输出核', value: '齿状核 (Dentate nucleus)' },
        { label: '优势联系', value: '皮质-脑桥-小脑-丘脑环路' },
        { label: '体征侧别', value: '同侧肢体共济失调' }
      ],
      functions: [
        '规划与协调同侧上、下肢多关节精细运动（如弹奏乐器、精准抓握）',
        '与前额叶及顶叶形成闭环，支持语言流畅性、序列预测与情绪调节',
        '经齿状核与红核/丘脑腹外侧核向对侧运动皮质回馈精确的时序校正信号'
      ],
      physiology: '新小脑在人类进化中与前额叶皮质同步扩张；一侧小脑半球通过交叉的脑桥小脑纤维接收对侧大脑半球指令，再经交叉的小脑上脚回投对侧大脑，形成双交叉的同侧控制规律。',
      bloodSupply: '小脑上动脉（上表面）与小脑后下动脉/前下动脉（下表面）。',
      innervation: '主要传入为脑桥小脑束（经小脑中脚）；主要传出经齿状核沿小脑上脚交叉至对侧丘脑 VL 核。',
      histology: '密集的水平小脑叶，内部深埋呈皱褶袋状的齿状核。',
      relatedIds: ['UBERON_0002037', 'UBERON_0001870', 'UBERON_0001897'],
      clinicalSummary: '小脑半球病变主要导致同侧肢体共济失调（指鼻不准、意向性震颤），而蚓部病变则以躯干与步态不稳为主。',
      pathologies: [
        { name: '小脑认知情感综合征 (Schmahmann 综合征)', note: '后叶小脑半球受损可引起执行功能下降、空间认知受损、语言语法简化与情感钝化。' },
        { name: '毛细胞型星形细胞瘤', note: '儿童常见良性小脑半球囊实性肿瘤，临床以同侧肢体笨拙及颅内压增高起病。' }
      ],
      diagnostics: '神经系统小脑定位查体、头颅增强 MRI。'
    },

    UBERON_0002285: {
      id: 'UBERON_0002285',
      nameZh: '侧脑室 (端脑室)',
      nameEn: 'Telencephalic ventricle',
      latin: 'Ventriculus lateralis',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '左右大脑半球深部成对的“C”形脑脊液腔隙，内含丰富脉络丛，是脑脊液生成、循环缓冲及维持颅内压稳态的核心腔室系统。',
      location: '深埋于左右大脑半球内，由前角（额角）、中央部、后角（枕角）及下角（颞角）构成，经室间孔（Monro 孔）通第三脑室。',
      metrics: [
        { label: 'CSF 日产量', value: '≈ 450–500 mL/日' },
        { label: '全脑 CSF 总量', value: '≈ 130–150 mL' },
        { label: '正常脑压', value: '80–180 mmH₂O' },
        { label: '通道出口', value: '室间孔 (Monro 孔)' }
      ],
      functions: [
        '脉络丛上皮主动分泌清亮脑脊液（CSF），每日循环更新约 3–4 次',
        '提供机械浮力（将 1,400g 脑重有效减负至约 50g）与颅内缓冲保护',
        '参与脑实质代谢废物清除（类淋巴系统）与化学微环境稳态维持'
      ],
      physiology: '侧脑室脉络丛生成的 CSF 经室间孔入第三脑室，经中脑导水管入第四脑室，再经正中孔（Magendie 孔）和外侧孔（Luschka 孔）进入蛛网膜下腔，最终经蛛网膜颗粒重吸收至上矢状窦静脉血。',
      bloodSupply: '脉络膜前动脉（颈内动脉分支）与脉络膜后动脉（大脑后动脉分支）供应脉络丛。',
      innervation: '脉络丛受交感与副交感神经调节分泌速率；室管膜纤毛摆动协助 CSF 定向流动。',
      histology: '内壁衬以单层纤毛立方/柱状室管膜细胞；侧脑室外侧壁室管膜下区（SVZ）含神经干细胞微环境。',
      relatedIds: ['UBERON_0002360', 'UBERON_0001873', 'UBERON_0002421', 'UBERON_0001894'],
      clinicalSummary: '脑脊液循环受阻或吸收障碍导致脑室扩张（脑积水），是神经科与神经外科最常见的急慢性病理状态之一。',
      pathologies: [
        { name: '正常压力脑积水 (NPH)', note: '老年交通性脑积水经典三联征：磁性步态障碍、认知减退与尿失禁（“湿、晃、痴”）。' },
        { name: '梗阻性脑积水', note: '导水管狭窄或肿瘤阻塞室间孔致侧脑室急性扩张、剧烈头痛、呕吐与意识恶化。' }
      ],
      diagnostics: '头颅 CT/MRI 测量 Evans 指数（>0.30 提示脑室扩大）；腰椎穿刺测压与放液试验（NPH）。'
    },

    UBERON_0002360: {
      id: 'UBERON_0002360',
      nameZh: '脑膜',
      nameEn: 'Meninx (Meninges)',
      latin: 'Meninges',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      summary: '包被脑与脊髓的三层结缔组织保护膜（硬脑膜、蛛网膜、软脑膜），提供机械防护、容纳脑脊液与脑血管床并承载硬膜静脉窦。',
      location: '介于颅骨内板/椎管壁与脑/脊髓实质表面之间，蛛网膜与软脑膜间构成充满脑脊液的蛛网膜下腔。',
      metrics: [
        { label: '解剖层次', value: '硬膜 / 蛛网膜 / 软膜' },
        { label: '关键腔隙', value: '硬膜外 / 硬膜下 / 蛛网膜下腔' },
        { label: '硬膜反折', value: '大脑镰 / 小脑幕' },
        { label: '痛觉敏感性', value: '极高 (三叉/迷走/颈神经)' }
      ],
      functions: [
        '硬脑膜致密纤维层抵御外力冲击，并形成大脑镰与小脑幕固定脑叶减少晃动',
        '蛛网膜下腔提供脑脊液“水垫”缓冲，并走行 Willis 环及皮质主要大动脉',
        '软脑膜紧贴脑表面并随穿支血管深入形成血管周隙（Virchow-Robin 隙），参与脑代谢清除'
      ],
      physiology: '脑实质本身无痛觉感受器，而硬脑膜、静脉窦及脑膜动脉富含三叉神经痛觉末梢，因此颅内牵拉、炎症或出血均通过脑膜痛觉通路引发剧烈头痛。',
      bloodSupply: '脑膜中动脉（上颌动脉分支，经棘孔入颅）及脑膜前、后动脉；静脉汇入硬脑膜静脉窦。',
      innervation: '幕上脑膜由三叉神经（CN V1–V3）支配；幕下脑膜由迷走神经（CN X）与上部颈神经（C1–C3）支配。',
      histology: '硬脑膜为致密胶原结缔组织（外骨膜层+内脑膜层）；蛛网膜为无血管纤维网；软脑膜为单层扁平间皮与疏松结缔组织。',
      relatedIds: ['UBERON_0002363', 'UBERON_0002285', 'UBERON_0000956'],
      clinicalSummary: '脑膜感染（脑膜炎）与蛛网膜下腔出血（SAH）均产生显著脑膜刺激征（颈强直、Kernig 征、Brudzinski 征）。',
      pathologies: [
        { name: '细菌性脑膜炎', note: '发热、剧烈头痛、颈强直与意识改变，属危及生命的急症，需立即经验性抗感染治疗。' },
        { name: '蛛网膜下腔出血 (SAH)', note: '多因颅内动脉瘤破裂所致，典型表现为“一生中最剧烈的雷击样头痛”。' }
      ],
      diagnostics: '急诊非增强头颅 CT（出血敏感）、腰椎穿刺脑脊液常规/生化/病原学检查、CTA/DSA。'
    },

    UBERON_0002363: {
      id: 'UBERON_0002363',
      nameZh: '硬脑膜',
      nameEn: 'Dura mater',
      latin: 'Dura mater encephali',
      system: 'nervous',
      systemZh: '神经系统',
      plates: ['brain'],
      aliasOf: 'UBERON_0002360',
      summary: '脑膜最外层坚韧的双层致密纤维膜，外层兼作颅骨内骨膜，内层向颅腔内折形成大脑镰与小脑幕，两层分离处构成硬脑膜静脉窦。',
      location: '紧贴颅骨内表面，仅在脑膜中动脉沟及颅缝处附着最牢固；在枕骨大孔处与硬脊膜相续。',
      metrics: [
        { label: '解剖双层', value: '骨膜层 + 脑膜层' },
        { label: '主要静脉窦', value: '上矢状窦 / 横窦 / 海绵窦' },
        { label: '标志动脉', value: '脑膜中动脉 (翼点深面)' },
        { label: '厚度', value: '≈ 0.5–1.0 mm' }
      ],
      functions: [
        '作为颅腔内最坚固的纤维机械屏障，分隔并稳固大脑两半球及大脑/小脑腔室',
        '容纳无瓣膜的硬脑膜静脉窦系统，汇集全脑静脉血并经蛛网膜颗粒回收脑脊液',
        '内含脑膜淋巴管，参与中枢神经系统免疫监视与大分子引流'
      ],
      physiology: '硬脑膜骨膜层与脑膜层紧贴，但在静脉窦处分开形成三角形硬壁静脉通道，不易塌陷，确保脑静脉回流通畅。',
      bloodSupply: '脑膜中动脉（最主要）、脑膜前动脉（筛前动脉分支）与脑膜后动脉。',
      innervation: '主要来自三叉神经脑膜支（V1 支配前颅窝与小脑幕，V2/V3 支配中颅窝），对牵拉与炎症极敏感。',
      histology: '高度致密交错排列的 I 型胶原纤维束与成纤维细胞，抗张强度极高。',
      relatedIds: ['UBERON_0002360', 'UBERON_0002285', 'UBERON_0000956'],
      clinicalSummary: '硬脑膜内外两侧潜在腔隙的出血（硬膜外血肿 vs 硬膜下血肿）在 CT 形态与病程上具有教科书级鉴别价值。',
      pathologies: [
        { name: '硬膜外血肿 (EDH)', note: '多因颞骨翼点骨折撕裂脑膜中动脉所致，CT 呈双凸透镜形（不跨颅缝），典型有“中间清醒期”。' },
        { name: '硬膜下血肿 (SDH)', note: '桥静脉撕裂所致，CT 呈新月形（可跨颅缝但不跨中线），老年轻微外伤后可呈慢性进展。' },
        { name: '脑膜瘤', note: '最常见原发性良性颅内肿瘤，起源于蛛网膜帽细胞并宽基底附着硬脑膜，MRI 见典型“硬膜尾征”。' }
      ],
      diagnostics: '急诊头颅 CT（区分双凸透镜 vs 新月形血肿）、增强 MRI（脑膜瘤与硬脑膜强化）。'
    }
  };

  global.ANATOMY_BRAIN_DATA = BRAIN_DATA;
})(window);
