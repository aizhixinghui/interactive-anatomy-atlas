# Atlas Anatomicus

[English](./README.md) | **简体中文**

基于 [`@ebi-gene-expression-group/anatomogram`](https://www.npmjs.com/package/@ebi-gene-expression-group/anatomogram) 与 [UBERON](https://obophenotype.github.io/uberon/) 解剖学本体构建的交互式人体解剖学参考图谱，采用构建期单文件内联打包，生成可直接离线打开、零 `fetch` 请求的自包含 `index.html`。

## 核心特性

- **三解剖图版直接内联**：内置经 SVGO 优化的 `homo_sapiens.male.svg`（82 个本体标注）、`homo_sapiens.female.svg`（83 个本体标注）与 `homo_sapiens.brain.svg`（28 个本体标注），优化时严格保留所有 UBERON/CL 本体 ID（`cleanupIds: false`），加载时自动移除 `visibility="hidden"` 并写入默认暖褐描边与填充。
- **13 大全身身体系统**：支持按神经、心血管、血液造血、呼吸、消化、泌尿、内分泌、淋巴免疫、骨骼、肌肉、体被脂肪、感觉器官、生殖系统筛选与图谱水彩着色切换。
- **四切面精细脑部视图**：将 28 个脑区划分为皮质脑叶、边缘系统、基底核、间脑内分泌、脑干小脑、脑室脑膜 6 大分区，内置腹侧面、水平切面、正中矢状面、背外侧面快捷聚焦导航与防重叠引线标注。
- **深度肌肉系统参考**：内置交互式四分区全身主要肌群起止点图谱（头颈、躯干与核心、上肢、下肢）、I / IIa / IIx 肌纤维分型对照表、三类肌组织鉴别矩阵（骨骼肌 / 心肌 / 平滑肌）、内脏平滑肌药理靶点及膈肌 T8/T10/T12 三大裂孔对照。
- **四标签页医学参考面板**：覆盖男/女全身及脑部全部本体结构，提供**概述**（含解剖毗邻、定量参数与脑区 Brodmann/纤维束/递质卡片）、**生理与通路**（血供、神经支配、组织学与跨图版跳转）、**临床关联**及**自测**（14 道临床病例题 + 三图版定位挑战）。
- **物理质感触感音效**：基于 Web Audio API 实时合成悬停微顿、点选木击、翻页与图版切换音效，支持一键静音。

## 快捷键

| 快捷键 | 功能 |
| --- | --- |
| `/` | 聚焦解剖结构搜索框 |
| `C` | 切换系统图谱着色 / 素描单色模式 |
| `L` | 开关解剖引线标注 |
| `0` | 重置缩放与平移视图 |
| `M` | 切换音效静音 |
| `Esc` | 退出定位自测或取消搜索聚焦 |

## 项目结构

```text
interactive-anatomy-atlas/
├── build.js                        # SVGO 优化、本体 ID 校验与单文件 HTML 构建脚本
├── index.html                      # 构建产物：零 fetch 请求的自包含单文件应用
├── package.json                    # 依赖与构建脚本定义
├── README.md                       # 英文文档（默认）
├── README.zh-CN.md                 # 简体中文文档
└── src/
    ├── styles.css                  # 暖羊皮纸医学参考视觉系统与 SVG 交互样式
    ├── app.js                      # SVG 初始化、图层排序、缩放平移、检索与自测逻辑
    ├── audio/
    │   └── tactile-audio.js        # Web Audio API 物理触感音效引擎
    └── data/
        ├── anatomy-brain.js        # 脑图版 28 个结构医学条目
        ├── brain-neuro-meta.js     # 脑区 6 大分区、Brodmann 分区、纤维束与递质数据
        ├── anatomy-male-viscera.js # 全身内脏系统医学条目
        ├── anatomy-male-systems.js # 全身其余系统医学条目
        ├── anatomy-female.js       # 女性特有生殖结构与骨组织医学条目
        ├── muscular-meta.js        # 骨骼肌分区图谱、肌纤维分型、平滑肌与膈肌详表
        └── quiz-bank.js            # 14 道临床病例选择题库与三图版定位挑战题池
```

## 快速开始

### 直接使用

构建产物 `index.html` 为完全自包含单文件，直接在浏览器打开或部署至任意静态 Web 服务器（如 Nginx、GitHub Pages、OSS）即可使用。

### 本地开发与重新构建

```bash
npm install
npm run build
```

执行 `npm run build` 会自动优化 `node_modules/@ebi-gene-expression-group/anatomogram` 中的 SVG、校验本体 ID 完整性并重新生成根目录 `index.html`。

## 数据与图源致谢

- 解剖矢量插图（`homo_sapiens.male.svg`、`homo_sapiens.female.svg`、`homo_sapiens.brain.svg`）改编自 [EMBL-EBI Gene Expression Group Anatomogram](https://www.npmjs.com/package/@ebi-gene-expression-group/anatomogram)（`@ebi-gene-expression-group/anatomogram`），遵循 [知识共享署名 4.0 国际许可协议（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/)。本项目所做修改：使用 SVGO 优化（`cleanupIds: false`）、内联嵌入单文件以及添加交互式 CSS/JavaScript 样式。
- 解剖学本体标识遵循 [UBERON](https://obophenotype.github.io/uberon/) 与 [Cell Ontology (CL)](https://obophenotype.github.io/cell-ontology/)。

## License

- 本项目源代码与原创参考文本采用 [MIT License](./LICENSE) 开源许可。
- 内嵌的解剖 SVG 插图仍遵循 EMBL-EBI Gene Expression Group 的 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可协议（其上游代码包采用 Apache License 2.0）。
