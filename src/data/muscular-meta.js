(function (global) {
  'use strict';

  /**
   * Detailed muscular system reference data for UBERON_0001134 (Skeletal muscle),
   * UBERON_0001135 (Smooth muscle), and UBERON_0001103 (Diaphragm).
   */
  const MUSCULAR_DETAIL = {
    UBERON_0001134: {
      muscleGroups: [
        {
          region: 'head_neck',
          regionZh: '头颈肌群',
          muscles: [
            {
              nameZh: '胸锁乳突肌',
              latin: 'M. sternocleidomastoideus',
              origin: '胸骨柄前部、锁骨内侧 1/3',
              insertion: '颞骨乳突、上项线外侧部',
              nerve: '副神经 (CN XI) · C2–C3',
              action: '单侧收缩使头向同侧屈、面转向对侧；双侧收缩屈颈或仰头'
            },
            {
              nameZh: '斜方肌',
              latin: 'M. trapezius',
              origin: '枕外隆凸、项韧带、C7–T12 棘突',
              insertion: '锁骨外侧 1/3、肩峰、肩胛冈',
              nerve: '副神经 (CN XI) · C3–C4',
              action: '上部提肩胛骨、中部内收、下部下拉并辅助肩胛骨上回旋'
            },
            {
              nameZh: '咬肌',
              latin: 'M. masseter',
              origin: '颧弓下缘及内侧面',
              insertion: '下颌支外侧面及下颌角咬肌粗隆',
              nerve: '三叉神经下颌支 (CN V3)',
              action: '强力上提下颌骨完成咀嚼闭合，单位横截面积咬合力居全身之冠'
            }
          ]
        },
        {
          region: 'trunk',
          regionZh: '躯干与核心',
          muscles: [
            {
              nameZh: '胸大肌',
              latin: 'M. pectoralis major',
              origin: '锁骨内侧半、胸骨前面、第 1–6 肋软骨',
              insertion: '肱骨大结节嵴',
              nerve: '胸外侧及胸内侧神经 (C5–T1)',
              action: '内收、内旋并前屈肩关节，固定上肢时辅助提肋吸气'
            },
            {
              nameZh: '背阔肌',
              latin: 'M. latissimus dorsi',
              origin: 'T7–L5 棘突、胸腰筋膜、髂嵴后部',
              insertion: '肱骨小结节嵴',
              nerve: '胸背神经 (C6–C8)',
              action: '后伸、内收并内旋肩关节，为引体向上与划水核心动力肌'
            },
            {
              nameZh: '腹直肌',
              latin: 'M. rectus abdominis',
              origin: '耻骨联合与耻骨嵴',
              insertion: '第 5–7 肋软骨前面及胸骨剑突',
              nerve: '第 7–11 肋间神经及肋下神经',
              action: '前屈脊柱、后倾骨盆、稳定核心并加压腹腔辅助呼气'
            },
            {
              nameZh: '竖脊肌',
              latin: 'M. erector spinae',
              origin: '骶骨背面、髂嵴后部、腰胸椎棘突',
              insertion: '上位肋角、横突、棘突及乳突',
              nerve: '脊神经后支节段性支配',
              action: '双侧收缩强力后伸脊柱维持直立姿势；单侧收缩使躯干侧屈'
            }
          ]
        },
        {
          region: 'upper',
          regionZh: '上肢肌群',
          muscles: [
            {
              nameZh: '三角肌',
              latin: 'M. deltoideus',
              origin: '锁骨外侧 1/3、肩峰、肩胛冈',
              insertion: '肱骨三角肌粗隆',
              nerve: '腋神经 (C5–C6)',
              action: '中束主导肩外展 (15°–90°)，前束前屈内旋，后束后伸外旋'
            },
            {
              nameZh: '肱二头肌',
              latin: 'M. biceps brachii',
              origin: '长头：肩胛骨盂上结节；短头：喙突',
              insertion: '桡骨粗隆及前臂筋膜',
              nerve: '肌皮神经 (C5–C6)',
              action: '强力屈肘并使前臂旋后（最强旋后肌），辅助屈肩'
            },
            {
              nameZh: '肱三头肌',
              latin: 'M. triceps brachii',
              origin: '长头：盂下结节；外/内侧头：肱骨后面',
              insertion: '尺骨鹰嘴',
              nerve: '桡神经 (C6–C8)',
              action: '肘关节唯一主要伸肌，长头同时辅助肩关节后伸与内收'
            },
            {
              nameZh: '肩袖肌群 (冈上/冈下/小圆/肩胛下肌)',
              latin: 'Musculi rotator cuff',
              origin: '肩胛骨冈上窝、冈下窝、外侧缘及肩胛下窝',
              insertion: '肱骨大结节与小结节',
              nerve: '肩胛上神经 / 腋神经 / 肩胛下神经',
              action: '动态稳定肱骨头于关节盂内，冈上肌启动外展前 15°'
            }
          ]
        },
        {
          region: 'lower',
          regionZh: '下肢肌群',
          muscles: [
            {
              nameZh: '臀大肌',
              latin: 'M. gluteus maximus',
              origin: '髂骨翼外面后部、骶骨与尾骨背面',
              insertion: '髂胫束及股骨臀肌粗隆',
              nerve: '臀下神经 (L5–S2)',
              action: '强力后伸并外旋髋关节，起立、登梯与冲刺的核心伸髋动力'
            },
            {
              nameZh: '髂腰肌',
              latin: 'M. iliopsoas',
              origin: '腰大肌：T12–L5 椎体；髂肌：髂窝',
              insertion: '股骨小转子',
              nerve: '腰丛分支 (L1–L3) 及股神经',
              action: '最强髋关节屈肌，固定下肢时前屈躯干'
            },
            {
              nameZh: '股四头肌',
              latin: 'M. quadriceps femoris',
              origin: '股直肌：髂前下棘；三股肌：股骨体前外内面',
              insertion: '经髌韧带止于胫骨粗隆',
              nerve: '股神经 (L2–L4)',
              action: '膝关节唯一强力伸肌；股直肌同时屈髋，膝跳反射效应肌'
            },
            {
              nameZh: '腘绳肌群 (股二头/半腱/半膜肌)',
              latin: 'Hamstrings',
              origin: '坐骨结节（股二头肌短头起自股骨粗线）',
              insertion: '腓骨头及胫骨内侧髁上端',
              nerve: '坐骨神经 (L5–S2)',
              action: '伸髋与屈膝，奔跑减速期强力离心制动保护前交叉韧带'
            },
            {
              nameZh: '小腿三头肌 (腓肠肌 / 比目鱼肌)',
              latin: 'M. triceps surae',
              origin: '股骨内外侧髁（腓肠肌）、胫腓骨后面（比目鱼肌）',
              insertion: '经跟腱止于跟骨结节',
              nerve: '胫神经 (S1–S2)',
              action: '强力跖屈踝关节推动步态蹬离，比目鱼肌兼具下肢静脉泵作用'
            },
            {
              nameZh: '胫骨前肌',
              latin: 'M. tibialis anterior',
              origin: '胫骨外侧髁及骨间膜上部',
              insertion: '内侧楔骨及第 1 跖骨底',
              nerve: '腓深神经 (L4–L5)',
              action: '背屈并内翻足部，受损可致典型“跨阈步态”（足下垂）'
            }
          ]
        }
      ],
      fiberTypes: [
        {
          type: 'I 型 (慢缩氧化型 / 红肌)',
          speed: '慢 (低 ATPase 活性)',
          metabolism: '有氧氧化 (富含线粒体与肌红蛋白)',
          fatigue: '极高抗疲劳',
          examples: '比目鱼肌、竖脊肌、膈肌（姿势与耐力）'
        },
        {
          type: 'IIa 型 (快缩氧化糖酵解型)',
          speed: '快 (中等偏高张力)',
          metabolism: '有氧 + 糖酵解双途径',
          fatigue: '中等抗疲劳',
          examples: '股四头肌、腓肠肌（中长跑与重复发力）'
        },
        {
          type: 'IIx 型 (快缩糖酵解型 / 白肌)',
          speed: '极快 (最大爆发力)',
          metabolism: '无氧糖酵解 (高肌糖原储备)',
          fatigue: '易疲劳 (易积乳酸)',
          examples: '眼外肌、短跑爆发力肌纤维'
        }
      ],
      tissueCompare: [
        { name: '骨骼肌', id: 'UBERON_0001134', striation: '明显横纹', control: '随意 (躯体运动神经)', cells: '多核长圆柱合胞体', calcium: '肌钙蛋白 C' },
        { name: '心肌', id: 'UBERON_0000948', striation: '明显横纹 + 闰盘', control: '非随意 (自律起搏 + 自主神经)', cells: '单/双核分支细胞', calcium: '肌钙蛋白 C' },
        { name: '平滑肌', id: 'UBERON_0001135', striation: '无横纹', control: '非随意 (自主神经 / 激素)', cells: '单核长梭形细胞', calcium: '钙调蛋白 (CaM)' }
      ]
    },

    UBERON_0001135: {
      smoothDistributions: [
        {
          site: '小动脉血管中膜',
          receptor: 'α1 (收缩) / β2 (舒张) / NO-cGMP',
          role: '调节总外周阻力 (TPR) 与动脉舒张压',
          drugs: '氨氯地平 (CCB)、硝酸甘油、哌唑嗪'
        },
        {
          site: '支气管与细支气管壁',
          receptor: 'β2 (舒张) / M3 (收缩) / H1',
          role: '控制气道阻力与通气/血流比值',
          drugs: '沙丁胺醇 (β2 激动剂)、噻托溴铵 (抗 M3)'
        },
        {
          site: '胃肠道纵/环肌层',
          receptor: 'M3 (促蠕动) / α2·β2 (抑制)',
          role: '分节运动与单向推进蠕动、括约肌门控',
          drugs: '山莨菪碱 (解痉)、多潘立酮'
        },
        {
          site: '膀胱逼尿肌与内括约肌',
          receptor: 'M3 (逼尿肌收缩) / α1A (尿道括约肌收缩)',
          role: '储尿期顺应舒张与排尿期协调排空',
          drugs: '坦索罗辛 (α1A 阻滞)、米拉贝隆 (β3 激动)'
        },
        {
          site: '虹膜瞳孔括约肌 / 开大肌',
          receptor: 'M3 (缩瞳) / α1 (散瞳)',
          role: '光反射精密调节进入眼内的光通量',
          drugs: '毛果芸香碱 (缩瞳)、去氧肾上腺素 (散瞳)'
        }
      ]
    },

    UBERON_0001103: {
      hiatusTable: [
        { name: '腔静脉孔 (Foramen venae cavae)', level: 'T8', structures: '下腔静脉、右膈神经分支', phase: '吸气时中心腱牵拉扩张，促进静脉回流' },
        { name: '食管裂孔 (Hiatus oesophageus)', level: 'T10', structures: '食管、迷走神经前后干、胃左动脉食管支', phase: '吸气时右膈脚收紧形成外部防反流钳夹' },
        { name: '主动脉裂孔 (Hiatus aorticus)', level: 'T12', structures: '腹主动脉、胸导管、奇静脉', phase: '位于正中弓状韧带后方，不受呼吸收缩压迫' }
      ],
      respiratorySynergy: [
        { phase: '平静吸气 (主动)', muscles: '膈肌 (贡献 70–80%) + 肋间外肌' },
        { phase: '用力深吸气 (辅助)', muscles: '胸锁乳突肌、前/中/后斜角肌、胸大肌、胸小肌' },
        { phase: '平静呼气 (被动)', muscles: '无需肌力，依赖肺泡表面张力与胸廓弹性回缩' },
        { phase: '用力呼气 / 咳嗽', muscles: '腹直肌、腹内外斜肌、腹横肌 + 肋间内肌' }
      ]
    }
  };

  const targets = [global.ANATOMY_MALE_SYSTEMS, global.ANATOMY_MALE_VISCERA];
  Object.keys(MUSCULAR_DETAIL).forEach(function (id) {
    targets.forEach(function (bag) {
      if (bag && bag[id]) {
        bag[id].muscularDetail = MUSCULAR_DETAIL[id];
      }
    });
  });
})(window);
