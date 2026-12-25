# Night City Terminal for DSH · 夜之城 · 警戒信号

如果你在寻找一款**简洁大气、又有氛围**的 DeepSeek Harness 主题，那你来对地方了。

**12 套配色，总有一款适合你。** 从默认的警戒黄，到荒坂的赤红、军用科技的橄榄绿、Afterlife 的霓虹紫、NCPD 的警灯蓝……还有一套亮白的创伤小组。换配色时，顶栏徽章、阵营台词、输入框边框和状态条都会一起换，不是只改一个按钮的颜色。

页面加载时会有一段可跳过的入侵启动；进入会话后，它就陪你安静地干活。新会话首页留了一句“无名小卒，还是名扬天下？”——至于答案，你自己写。

> 非官方同人主题，与 CD PROJEKT RED、DeepSeek 无关联。项目不包含游戏截图、官方标志或原版界面素材；相关名称归各自权利人所有。

## 安装

在 DSH 的插件市场（dshmarket）搜索 **Night City Terminal** 安装，或在 DSH 的“插件 → 添加插件”中填入本仓库地址。安装后主题默认启用，可在 **设置 → 通用 → 夜之城终端** 中开关或切换十二套配色。

## 当前版本包含

- **夜之城终端深色主题**：正式配色名为 **夜之城 · 警戒信号**（`NIGHT CITY // HAZARD`）——深蓝黑底、工业黄强调、霓虹青信息色、警报红错误色。调整背景层级、边框、卡片、输入区、代码块、气泡、焦点和滚动条等语义色。
- **配色预设**：设置 → 通用 → 夜之城终端 下方的“配色方案”单选组可切换十二套配色：**夜之城 · 警戒信号**（默认，深蓝黑底 + 工业黄 `#F3E600` + 霓虹青 `#2DE2E6`）、**街头小子 · 街区涂鸦**（深紫黑底 `#0B0712` + 玫红 `#FF2F87` + 霓虹青 `#38E8FF`，喷漆黄警告 `#FFD84A`）、**创伤小组 · 白金急救**（bright 浅色分支：冷瓷底 `#EDF4F0` / 白色卡片 `#FFFFFF` + 电击绿 `#00FFA3` 只做填充、描边与状态灯 + 手术墨绿 `#006E56` 用于可读文字 + 电弧青 `#00D9FF` / 监护深青 `#0A6C7C` + 警示橙 `#FF7A1A` / 文字 `#A9580F` + 深墨文字 `#08211B`）、**荒坂 · 赤御礼**（深色：深夜黑 `#09090D` + 荒坂红 `#FF3150` + 旧金 `#C9A45D` / 冷白 `#D8E2EF`）、**军用科技 · 战术橄榄**（深色：战区黑 `#090E0B` + 酸性橄榄 `#B7D94A` + 军灰白 `#D7E2C4` / 警戒黄 `#FFB000`）、**康陶 · 青瓷朱砂**（深色：深夜青 `#061016` + 青瓷青 `#18D6D2` + 瓷白 `#F2E8D5` / 朱砂 `#E2483D`）、**公司 · 玻璃幕墙**（深色：玻璃黑 `#0A0D14` + 冷银蓝 `#B7C6D9` + 香槟金 `#D4AF72` / 象牙白 `#E8EEF6`）、**游民 · 恶土日落**（深色：旧引擎黑 `#0D0B08` + 日落橙 `#FF914D` + 绿洲青 `#58D6CE` / 沙尘米 `#D9C39A`）、**Afterlife · 余烬酒吧**（深色：长夜蓝 `#080C1A` + 电光紫 `#8E7BFF` + 冷蓝霓虹 `#69D6FF` / 霓虹粉 `#FF6CA8`）、**Lizzie's Bar · 迷幻霓虹**（深色：深黑紫 `#0B0614` + 酸荧光黄绿 `#C8FF4D` + 电光玫红 `#FF3FA4` / 冰白 `#F6EDFF`）、**Netwatch · 冰墙**（深色：冰墙黑 `#040B12` + 冰青 `#5BE7FF` + 电蓝 `#6C8CFF` / 冰白 `#E6FBFF`）、**NCPD · 夜巡**（深色：炭黑底 `#131114` + 警灯蓝 `#49A7FF` + 徽章金 `#FFC04D` / 警灯红 `#FF405B`）。切换会同时更换 HUD 的底板、卡片/浮层底色、边框层、环境光和主强调、信息色、warning 状态、输入区边框与状态条呼吸色；完成绿/等待橙/错误红保持独立。创伤小组 bright 不使用扫描线或网格，启动页进度条用深墨绿到电击绿的主题渐变；行内代码、表格、侧栏台词卡与选中/悬停行均为浅底深字。选择持久化，主题关闭时撤销 token 覆盖、重新开启恢复；内置外观与菜单/弹窗等共享组件也会跟随当前配色的语义 token。
- **配色快捷键**：DSH「快捷键」页新增「夜之城主题：切换到下一套配色」。Windows / Linux 桌面默认 `Ctrl+Alt+T`，macOS 默认 `Cmd+Option+T`；Web 版不设默认（`Ctrl+Alt+T` 已被侧栏“新建浏览器标签”占用）。窗口内生效，仅在主题开启时响应，按 12 套顺序循环并沿用原有的持久化与 light/dark 分支切换，可在 DSH 快捷键设置里改绑或恢复默认。
- **顶栏阵营徽章**：会话顶栏标题行右侧显示当前配色的「原创 SVG 几何徽记 + 英文 // 中文」（如 `ARASAKA // 荒坂`）；随配色切换、快捷键循环与 light/dark 分支同步更新，主题关闭时隐藏。窄标题容器自动收成英文或仅图标，`aria-label`/`title` 始终保留完整双语名称；徽记是原创几何图形，不使用官方商标素材。
- **阵营标语**：Hero 大标语和侧栏台词卡随当前配色切换，中英同步；夜之城保留“无名小卒，还是名扬天下？”，其余 11 套各有短句（例如荒坂“秩序之上，荒坂长存。”、NCPD“巡行黑夜，警灯长明。”）。中文每行 ≤7 字（两行合计 ≤12 字）、英文副标 ≤22 字符以适配侧栏；`NC Maoken Glitch` 子集已扩至 94 个字形覆盖全部新标语。
- **入侵式启动提示**：每次页面加载播放一次两阶段启动引导。第一阶段约 3.2 秒，带 0→100% 的入侵进度条；进度到 100% 后切到“入侵成功”页面停留约 1.8 秒，再约 0.3 秒淡出进入 DSH。两阶段的大字标题“正在入侵本地节点”和“入侵成功”使用内嵌的猫啃网故障黑（英文标题回退 Orbitron）。面板采用不对称切角：右上约 52px、左下约 34px，不补斜边描边。按任意键、点击或按“跳过”可立即进入；开启系统“减弱动态效果”时缩短到约 1.6 秒并关闭逐行动画。
- **会话状态条**：通过官方 `conversation.composer.dock` 插槽放在输入框下方，和活动、用量、上下文统计胶囊同一行；整行与输入框卡片同宽，左侧状态条的高亮边对齐输入框左边，最右侧的上下文用量贴齐输入框右边。状态条高约 28px，自动伸展占满左侧空间，比普通统计胶囊更醒目；细边框从左侧状态色向右逐渐变暗，只有左侧保留 3px 高亮条。它显示英文状态码、中文说明和信号条，运行中信号条会跳动；空间不足时自动收起徽章、信号条或英文码，并允许中文说明省略。它只读取 DSH 已发布的会话状态，不执行任何安全操作。
- **主对话区 HUD 卡片**：操作员消息显示为右对齐的切角传输卡，带 `OPERATOR // TRANSMISSION` 标签带、深蓝渐变底和黄色右侧强调条。已完成的过程日志显示为带细边框的 TRACE 卡片，顶部有 `TRACE // PROCESS` 小标签和原有步骤标题，卡片内保留 DSH 的折叠、展开和滚动行为；“已完成，用时……”单独显示为小型 HUD 元信息条。助手最终回答保持开放正文，使用青色导引线、黄色标题标记和统一的引言、代码、表格边框；窄屏下会自动收紧内边距并隐藏装饰标签。
- **阵营台词**：新会话首页顶部大字和会话中的侧栏铭牌显示当前配色的中英双语短句；夜之城保留“无名小卒，还是名扬天下？”，其余配色各有原创短句（如“秩序之上，荒坂长存。”“巡行黑夜，警灯长明。”）。中文用内嵌的猫啃网故障黑子集（Maoken Glitch Sans，笔画带故障切割与尖角），英文和数字用 Orbitron，均为随主题内嵌的 OFL 字体子集，不请求网络。进入会话后大字随首页卸载，侧栏“新会话”按钮下方渐显同一句阵营短句；回新会话时隐藏，侧栏折叠成窄轨时隐藏。
- **侧边栏 HUD**：保留原品牌 logo 与名称，只给品牌行加基准线和小条码；新会话按钮改为方正的黄色主操作并带切角。工作区标题使用带 `//` 前缀的青色等宽小字，工作区和会话行更方正，选中会话带左侧黄色高亮条、深色 HUD 底和细线。折叠、搜索、拖拽排序、右键菜单与键盘操作保持 DSH 原行为。
- **输入区 UPLINK 卡片**：输入框改为更方正的 2px 圆角终端卡，细扫描线底纹、左上角 `UPLINK // INPUT` 小标。1px 边框与状态条同步，从左向右颜色渐暗：等待指令时青蓝、命令执行中黄色、刚执行完毕绿色（约 2.6 秒后回青蓝）、等待操作员响应橙色、出错红色；聚焦时边框和左条按当前状态色提亮并出现轻微内/外发光。命令执行中，状态条和输入框的**边框**会整圈同时明暗呼吸：边框渐变左端、中段、暗端、左侧条和光晕都跟随同一个亮度变量，从左到右的渐暗顺序不变但不会横向流动；状态条里的文字、徽章和信号条保持固定状态色，不随呼吸变化。默认警戒信号的边框色值在亮黄 `#F3E600` 与暗黄 `#7A7300` 间平滑交替（单向 1.2 秒，完整来回约 2.4 秒）；减弱动态模式下不呼吸。底部工具栏加淡青分隔线；加号按钮改为青边深色方块，发送按钮改为工业黄方块和深色箭头。其余权限、模型 chip 只统一方角；不改变输入、发送、附件、菜单、快捷键或高度逻辑，不裁切卡片内的弹出层。
- **会话顶栏 + 标签条**：会话顶栏加淡深蓝渐变底和一条从黄到青再到透明的细底边。面包屑标题前加黄色 `//` 小标；标签条使用等宽字体，未选中标签为灰青色，hover 提亮；当前标签使用工业黄文字和淡黄底，不显示标签下划线。顶栏内按钮和 chip 统一 2px 方角与青色 focus-visible；不改动标题文字、面包屑截断、标签换行/More 折叠、菜单与点击行为。
- **设置面板 HUD**：设置弹窗改为 2px 方角的悬浮终端面板，带深蓝渐变 + 极淡扫描线底、青色细边、顶部黄→青 2px 强调线和深色投影；左上标题前加黄色 `//`。左侧导航未选中为灰青色，hover 淡青；当前项用黄字、黄色左侧条和淡黄到深青渐变底。通用设置页的标题、分组小标题、卡片统一为终端风格（2px 方角、细青边、左缘淡黄条、深色底）。弹窗尺寸、网格、滚动、关闭/Esc/焦点陷阱、导航顺序和所有设置控件逻辑不变；其他设置分区只套用外壳与导航样式。
- **全局菜单与弹出选择器**：共享 `MenuSurface` 的模型选择、权限菜单、斜杠/输入触发菜单、右键菜单和子菜单统一为 2px 方角、青色细边、深蓝渐变 + 淡扫描线、深色投影和顶部黄→青细强调线。菜单项统一方角并使用稍亮的淡青悬停底；`aria-checked`、`aria-selected`、`aria-current` 标记的当前项加左侧黄条；`data-menu-group-heading` 分组标题改为青色等宽小字，分隔线改为淡青渐变。危险项继续保持红色，禁用项保持低透明度；搜索框、模型详情面板内部、菜单定位、portal、键盘导航、焦点和滚动逻辑不变。
- **Tooltip / HoverCard / 独立 Modal**：Tooltip 改为深蓝渐变、2px 方角、青色细边和小投影；HoverCard 的 compact/preview 卡片统一为 2px 方角、青色细边、深蓝渐变 + 扫描线、顶部黄青细线和深投影，内容、定位、桥接区、悬停计时和复制行为保留。独立 `role="dialog"` 确认弹窗（设置面板除外）改为同样的 2px 方角 HUD 面板、深蓝渐变 + 扫描线背景、黄青顶部线、深投影和标题色；弹窗内按钮统一 2px 方角（switch/checkbox/radio/tab 不压扁）与青色 focus-visible；warning 图标、危险按钮和 footer 顺序保留。Tooltip 的触发延迟、最大宽度、滚动、pointer-events 不变。
- **独立开关**：设置 → 通用 → 夜之城终端，使用左右胶囊滑块。首次安装会自动启用；关闭后恢复内置外观。

- **右侧文件预览**：黑色主题下，右侧栏展开时暂时隐藏全屏 CRT 横向扫描线，避免 xlsx、文档等预览表面出现 4px 暗纹；收起右栏后扫描线自动恢复。网格、径向环境光、边角装饰和配色不受影响。

## 界面预览

前两张是启用主题后的真实 DSH 截图：新对话首页和启动页；第三张是按同样风格生成的主题列表预览，展示十二套配色。

![新对话首页：无名小卒，还是名扬天下？](assets/screenshot-new-chat.png)

![启动页：正在入侵本地节点](assets/screenshot-startup.png)

![主题列表：十二套配色与设置面板](assets/screenshot-theme-list.png)

## 使用与关闭

安装并启用插件后，主题会自动接管 DSH 外观。主题开启期间，内置外观卡片仍可见，但会被本主题重新接管；请用“夜之城终端”一行关闭，或者在插件管理中停用插件。

关闭开关后，状态条和启动提示也随之隐藏。插件不修改宿主文件，主题、样式、插槽都会在停用后撤销。

启动提示与状态文案仅作叙事皮肤使用，不代表真实的网络安全、连接或授权状态。本插件是非官方同人主题，与 CD PROJEKT RED、DeepSeek 无关联，不包含游戏截图、官方标志或原版界面素材；相关名称归各自权利人所有。

## 已知限制

- 当前内置十二套配色：夜之城 · 警戒信号、街头小子 · 街区涂鸦、荒坂 · 赤御礼、军用科技 · 战术橄榄、康陶 · 青瓷朱砂、公司 · 玻璃幕墙、游民 · 恶土日落、Afterlife · 余烬酒吧、Lizzie's Bar · 迷幻霓虹、Netwatch · 冰墙、NCPD · 夜巡是深色 HUD；创伤小组是 `colorScheme: light` 的 bright 分支（电击绿 + 冷瓷白底）。开启时内置外观卡片也会被夜之城主题接管，先关闭本主题才可使用内置浅色或深色外观。原提案的十二套配色现已全部完成。
- 主题的扩展色沿用 DSH 当前的语义变量；DSH 升级后可能需要调整。
- 开关状态保存在当前网页的本地存储；换浏览器或清空数据后会回到默认启用。
- 启动提示每次页面加载都会出现；第一版未提供强度设置。
- 状态条只通过官方 composer dock 插槽挂载；为了让这一行与输入框卡片左右对齐，额外对 DSH 当前的 `data-composer-dock` 容器设置了宽度和对齐。若该属性以后变化，最坏会退回一行居中显示，不会消失。空白会话首页不显示。
- 主对话区卡片样式使用 DSH 当前版本已有的语义数据属性（`data-message-bubble`、`data-chat-flow-kind`、`data-step-process`、`data-process-activity`、`data-turn-process`、`md-code-block`），不使用哈希类名。若升级后这些属性改名，对应装饰会退回 DSH 默认外观，不影响功能；过程日志卡片只在 DSH 将步骤分组显示时出现。
- 台词大字通过官方 `conversation.hero.frame` HOC 注册（`id=night-city-hero-quote`，`order=-100`，排在 `pixel-whale` 外层）；只在 `hero=true` 且主题启用时返回原 children 之外的台词片段。新会话按钮外框和侧栏铭牌通过官方 `sidebar.session.action` HOC 注册（`id=night-city-sidebar-action`）。
- 台词铭牌渐显依赖 `data-conversation-content[data-content-phase="active"]`，侧边栏样式依赖 `data-sidebar-scrollport`、`data-sidebar-workspace-header`、`data-row-key^="session:"` / `data-row-key^="workspace:"`、`data-window-drag` + `data-sidebar-toggle`。若 DSH 升级改名，对应装饰退回默认外观。侧栏折叠时不显示铭牌。
- 内嵌的猫啃网故障黑子集包含台词、阵营标语和两阶段启动大字所需的 94 个不同汉字/标点字形，不能用于其他中文文案；若修改台词/启动标题需要重新生成子集。Orbitron 使用官方拉丁变量字体文件。字体授权与来源见 `font-licenses/`。
- 输入区样式使用 `data-composer-card`、`button[aria-haspopup="listbox"]`、`button[aria-busy]`、`[data-composer-card] > div:last-child`（工具栏分隔线），以及 `[data-composer-seat]:has(.nc-statusband[data-phase="..."])`（读取同一会话的实时状态色）这些当前 DSH 的语义属性/结构；升级若改变结构，最坏退回默认按钮、分隔线或单色边框外观。卡片刻意不设 `overflow`/`clip-path`，避免裁切 Overlay 菜单。
- 会话顶栏样式依赖 `header[data-window-drag]:has([data-conversation-header-leading])`、`[data-conversation-tabs]`、`[role="tab"]` / `[aria-selected="true"]` 和标题内的 `nav[aria-label]`；不使用哈希类名，也不替换 `conversation.header` / `conversation.session.header` 等已占用插槽。若升级后属性改名，装饰退回默认顶栏外观，不影响功能。
- 设置面板样式依赖 `[data-shortcut-modal="settings"]`、`> div:has(+ nav)`、`> nav button` / `[aria-current="true"]`、`section[aria-labelledby] > h3` 以及 `div:has(> [data-slot="settings.general.group"])`；不改设置插槽、不写设置状态。若 DSH 升级改结构，设置页回退默认外观，功能不受影响。
- 菜单样式依赖共享 `MenuSurface` 的 `[data-menu-material]`、`[data-menu-backing]`、`[data-menu-group-heading]`、`role="menuitem"` / `"menuitemradio"` / `"option"` / `"separator"` 以及 `aria-checked` / `aria-selected` / `aria-current`；作用域内还覆盖了 `--dsw-menu-surface-fill`、`--dsw-alias-interactive-bg-hover`、`--dsw-alias-menu-icon` 三个菜单本地的变量。若升级改名，菜单退回默认外观。
- Tooltip 依赖 `role="tooltip"` 与现有 `data-side` / `data-portal` 等属性不变；独立 Modal 依赖 `role="dialog"`、`aria-modal="true"` 并排除设置弹窗 `[data-shortcut-modal="settings"]`。HoverCard 没有专用 data 属性，使用卡片 inline style 中始终设置的 `--dsh-hover-preview-fade`（`[style*="--dsh-hover-preview-fade"]`）定位；DSH 升级若移除该变量，HoverCard 只退回已有深色 token 外观，不会影响其定位、桥接和复制行为。不改 Tooltip/HoverCard/Modal 的 TSX、槽位或状态。
- 配色预设保存在 `dsh.night-city-theme.palette`；十二套定义在 `client.js` 的 `PALETTES`。夜之城、街头小子、荒坂、军用科技、康陶、公司、游民、Afterlife、Lizzie's、Netwatch、NCPD 使用深色 `night-city` 主题（除默认 hazard 外通过 `overrideTokens` 叠各自 token）；**创伤小组注册为独立的 `night-city-trauma`，`colorScheme: 'light'`，让 DSH 组件按 bright 分支渲染**，浅色语义 token 来自 `SURFACE_TOKEN_OVERRIDES.trauma`（由 `paletteTokenOverrides` 汇入主题定义，不再叠在深色主题上）。`SURFACE_CSS_VARIABLES`（body inline CSS 变量）负责自定义 HUD 底板/卡片/边框/环境光，`--nc-primary-gradient` 单独承载霓虹绿主按钮渐变；切换配色时同步 `ctx.theme.setTheme(...)`。关闭主题或卸载时撤销当前配色 override、恢复内置外观、释放两个主题并清理 inline 变量。设置项只新增配色单选组，不改宿主设置结构。荒坂的运行色是旧金 `#C9A45D`、军用科技是橄榄 `#B7D94A`、康陶是青瓷青 `#18D6D2`、公司是冷光蓝 `#7CC8FF`（待机钢灰蓝 `#7F93A8`）；游民是日落橙 `#FF914D`；Afterlife 是电光紫 `#8E7BFF`；Lizzie's 是酸荧光黄绿 `#C8FF4D`；Netwatch 是冰青 `#5BE7FF`；NCPD 是警灯蓝 `#49A7FF`。

## 本地自检

```bash
node test/theme-lifecycle.cjs
```

脚本验证主题启用、宿主偏好回写、设置开关、持久化关闭、插件卸载恢复，十二套配色与快捷键循环、阵营徽章和阵营标语、状态条挂在 `conversation.composer.dock` 官方插槽等；不验证实际渲染效果。

## 字体与台词出处

- 中文：猫啃网故障黑 Maoken Glitch Sans，© 2021 Maoken, NightFurySL2001，基于思源黑体 CN Heavy 改造，SIL Open Font License 1.1；来源 <https://www.maoken.com/freefonts/14318.html>（字形子集取自 npm `@fontpkg/maoken-glitch-sans@1.0.0` 的 `猫啃网故障黑.otf`）。
- 英文与数字：Orbitron，Copyright 2018 The Orbitron Project Authors，SIL Open Font License 1.1；来源 <https://github.com/theleagueof/orbitron>。
- 台词：夜之城的问句取自德克斯特·德肖恩（Dexter DeShawn）对 V 的提问“Would you rather live in peace as Mr. Nobody, or go down for all times in a blaze of glory?”的中文意译“无名小卒，还是名扬天下？”；其他阵营短句为本项目原创文案。仅作主题装饰用，界面不显示出处（此处文档保留来源说明）。
- 字体许可证全文位于 `font-licenses/MaokenGlitch-OFL.txt` 与 `font-licenses/Orbitron-OFL.txt`。

## 许可证

插件代码与原创图形、文案以 **MIT License** 发布，见 [LICENSE](LICENSE)。内嵌字体子集遵循各自的 **SIL Open Font License 1.1**，完整条款与来源见 `font-licenses/` 和上文“字体与台词出处”。
