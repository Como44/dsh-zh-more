window.__ModuleLoader__.load({
  id: 'dsh-zh-more',
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
    var React = require('react');

    // ============================================================
    // dsh-zh-more 浏览器端半身
    //
    // 仅在界面语言为中文（locale.active === 'zh'）时生效：
    //   1. 斜杠命令菜单：英文命令名（如 /compact）→ 中文名；
    //   2. 设置 → 插件列表：插件卡片由「英文模块名」改为「中文名 + 一句话用途」；
    //      并新增分类标签栏（全部/系统/界面/模型/工具/安全/增强）与
    //      备注徽章（官方/自研/第三方），按非专业用户视角规划；
    //   3. 三种显示模式（设置 → 翻译设置，localStorage 持久化）：
    //      - zh   只显示中文（默认）：命令名/插件名只显示中文
    //      - both 中英都显示：中文为主，英文跟在后面
    //      - off  不翻译：保持英文原样
    //   4. 界面切回英文或模式关闭时自动还原（原文本存于 data 属性）。
    // ============================================================

    const MARK = 'dsh-zh-more';

    // ── 内置斜杠命令名 → 中文名 ──────────────────────────────────
    const COMMAND_NAMES = {
      compact: '压缩对话',
      feedback: '会话反馈',
      goal: '任务目标',
      model: '切换模型',
      permission: '权限设置',
      plan: '计划模式',
      export: '导出会话',
    };

    // ── 插件清单：完整模块名 → [中文名, 一句话用途] ───────────────
    const PLUGIN_INFO = {
      // 官方基础包（@deepseek-ai/dsh-base）
      '@deepseek-ai/cordis-plugin-timer': ['定时器服务', 'Cordis 定时任务调度'],
      '@deepseek-ai/cordis-plugin-hmr': ['热更新服务', '配置/插件改动的热重载'],
      '@deepseek-ai/cordis-plugin-loader': ['插件加载器', '加载与管理已挂载插件'],
      '@deepseek-ai/dsh-llm': ['大模型接口层', '统一的大模型调用抽象'],
      '@deepseek-ai/dsh-session': ['会话核心', '会话事件与状态的核心存储'],
      '@deepseek-ai/dsh-typert-registry': ['远程调用注册表', '主机远程接口注册中心'],
      '@deepseek-ai/dsh-typert-loader': ['远程调用加载器', '按需加载远程接口'],
      '@deepseek-ai/dsh-api-gateway': ['API 网关', '浏览器与主机之间的接口网关'],
      '@deepseek-ai/dsh-session-title': ['会话标题', '自动生成会话标题'],
      '@deepseek-ai/dsh-session-title-first-prompt-llm': ['会话标题(LLM)', '用大模型根据首条消息起标题'],
      '@deepseek-ai/dsh-user-questions': ['提问组件', '需要用户确认时的提问界面'],
      '@deepseek-ai/dsh-agent': ['智能体核心', 'Agent 的创建与运行管理'],
      '@deepseek-ai/dsh-agent-default-model': ['默认模型配置', '新会话默认使用的模型'],
      '@deepseek-ai/dsh-jobs-local': ['后台任务', '后台作业的启停与读取'],
      '@deepseek-ai/dsh-llm-retry': ['大模型重试', '模型调用失败自动重试'],
      '@deepseek-ai/dsh-settings-file': ['设置存储', '设置项的落盘与热读取'],
      '@deepseek-ai/dsh-credentials-local': ['凭据存储', 'API 密钥等凭据本地保存'],
      '@deepseek-ai/dsh-llm-pi-ai': ['Pi.ai 接入', 'Pi.ai 模型提供方适配'],
      '@deepseek-ai/dsh-session-persistence-jsonl': ['会话落盘', '会话日志 JSONL 持久化'],
      '@deepseek-ai/dsh-attachment-local': ['附件存储', '会话附件本地管理'],
      '@deepseek-ai/dsh-session-query-sqlite': ['会话查询', 'SQLite 会话检索'],
      '@deepseek-ai/dsh-session-projection': ['会话投影', '把会话事件折叠成界面投影'],
      '@deepseek-ai/dsh-session-telemetry-otel': ['遥测上报', '用量遥测（默认关闭）'],
      '@deepseek-ai/dsh-subprocess-local': ['子进程执行', '运行外部命令与子进程'],
      '@deepseek-ai/dsh-sandbox-local': ['沙箱执行', '受限环境下的命令执行'],
      '@deepseek-ai/dsh-sandbox-policy': ['沙箱策略', '文件读写权限策略控制'],
      '@deepseek-ai/dsh-bash-sandbox': ['Bash 沙箱', 'Linux/macOS 终端沙箱'],
      '@deepseek-ai/dsh-pwsh-sandbox': ['PowerShell 沙箱', 'Windows 终端沙箱'],
      '@deepseek-ai/dsh-user-approval': ['用户审批', '敏感操作的批准与拒绝'],
      '@deepseek-ai/dsh-permission-presets': ['权限预设', '只读/工作区写入/完全访问档位'],
      '@deepseek-ai/dsh-shell-env': ['终端环境', '会话级环境变量注入'],
      '@deepseek-ai/dsh-tool-bash': ['Bash 工具', 'Agent 执行 Bash 命令的工具'],
      '@deepseek-ai/dsh-tool-pwsh': ['PowerShell 工具', 'Agent 执行 PowerShell 的工具'],
      '@deepseek-ai/dsh-tool-jobs': ['任务工具', 'Agent 管理后台作业的工具'],
      '@deepseek-ai/dsh-fs-observation-policy': ['文件观察策略', '控制文件工具何时须先读后写'],
      '@deepseek-ai/dsh-tool-fs': ['文件工具', 'Agent 读/写/改文件的工具'],
      '@deepseek-ai/dsh-tool-fs-search': ['文件搜索工具', 'Agent 搜索目录与文件内容的工具'],
      '@deepseek-ai/dsh-agent-instructions': ['智能体指令', 'AGENTS.md 项目指令注入'],
      '@deepseek-ai/dsh-skill': ['技能核心', 'Skill 技能系统的注册与加载'],
      '@deepseek-ai/dsh-skill-filesystem': ['文件系统技能', '从工作区加载技能文件'],
      '@deepseek-ai/dsh-skill-badge': ['技能徽章', '技能元信息徽章'],
      '@deepseek-ai/dsh-tool-skill': ['技能工具', 'Agent 加载技能的工具'],
      '@deepseek-ai/dsh-commands': ['命令注册表', '斜杠命令的定义与执行'],
      '@deepseek-ai/dsh-command-feedback': ['/feedback 命令', '记录会话反馈'],
      '@deepseek-ai/dsh-goal': ['目标管理', '长期任务目标的创建与维护'],
      '@deepseek-ai/dsh-goal-round-driver': ['目标轮次驱动', '自动续跑目标轮次'],
      '@deepseek-ai/dsh-command-goal': ['/goal 命令', '设置或查看任务目标'],
      '@deepseek-ai/dsh-plan-mode': ['计划模式', '先出计划、批准后再实施'],
      '@deepseek-ai/dsh-token-meter': ['Token 计量', '统计输入输出 Token'],
      '@deepseek-ai/dsh-compaction-basic': ['上下文压缩', '压缩过长对话历史'],
      '@deepseek-ai/dsh-command-compact': ['/compact 命令', '手动压缩对话历史'],
      '@deepseek-ai/dsh-subagent': ['子智能体核心', '子 Agent 的创建与调度'],
      '@deepseek-ai/dsh-subagent-spawn-in-process': ['子智能体(spawn)', '独立上下文子任务执行'],
      '@deepseek-ai/dsh-subagent-fork-in-process': ['子智能体(fork)', '继承上下文的子任务分支'],
      '@deepseek-ai/dsh-tool-subagent-control': ['子智能体控制工具', '管理后台子智能体'],
      '@deepseek-ai/dsh-tool-subagent-control/list-agents': ['子智能体列表工具', '列出可续聊的子智能体'],
      '@deepseek-ai/dsh-tool-subagent': ['子智能体工具', '派发子任务'],
      '@deepseek-ai/dsh-tool-subagent-fork': ['子智能体分支工具', '派发继承上下文的分支任务'],
      '@deepseek-ai/dsh-tool-subagent-report': ['子智能体报告工具', '回收子任务结果'],
      '@deepseek-ai/dsh-workflow-worker-thread': ['工作流执行器', '多智能体编排工作流'],
      '@deepseek-ai/dsh-tool-workflow': ['工作流工具', 'Agent 编排批量子任务'],
      '@deepseek-ai/dsh-tool-call-timeout-policy': ['工具超时策略', '工具调用超时控制'],
      '@deepseek-ai/dsh-spill-local': ['溢出存储', '超长输出的落盘暂存'],
      '@deepseek-ai/dsh-spill-policy': ['溢出策略', '超长输出截断与暂存规则'],
      '@deepseek-ai/dsh-session-checkpoint-policy': ['会话检查点', '会话进度快照'],
      '@deepseek-ai/dsh-compaction-tool-result-pruner': ['结果裁剪', '压缩时裁掉过长的工具结果'],
      '@deepseek-ai/dsh-tool-todo': ['待办工具', '任务清单的创建与更新'],
      '@deepseek-ai/dsh-tool-goal': ['目标工具', 'Agent 管理长期目标'],
      '@deepseek-ai/dsh-tool-ralph': ['Ralph 循环工具', '全新上下文迭代循环'],
      '@deepseek-ai/dsh-tool-str-replace-editor': ['文本替换工具', '文件内容的查找替换'],
      '@deepseek-ai/dsh-repeat-tool-reminder': ['重复工具提醒', '提醒模型不要重复调用同一工具'],
      '@deepseek-ai/dsh-web': ['联网能力', '联网搜索能力入口'],
      '@deepseek-ai/dsh-web-search-deepseek': ['DeepSeek 搜索', 'DeepSeek 官方联网搜索'],
      '@deepseek-ai/dsh-tool-web': ['联网工具', 'Agent 搜索网页的工具'],
      '@deepseek-ai/dsh-tools': ['工具开关', 'Agent 工具集开关'],
      '@deepseek-ai/dsh-system-prompt': ['系统提示词', 'Agent 系统提示词与人格'],
      '@deepseek-ai/dsh-agent-loop': ['智能体循环', 'Agent 主循环调度'],
      '@deepseek-ai/dsh-fs-sandbox': ['文件系统沙箱', '文件访问沙箱执行'],
      '@deepseek-ai/dsh-llm-deepseek': ['DeepSeek 接入', 'DeepSeek 官方模型适配'],
      // 官方 Web 应用包（@deepseek-ai/dsh-web-app）
      '@deepseek-ai/dsh-code-runtime-worker-thread': ['代码执行运行时', '工作流代码的执行环境'],
      '@deepseek-ai/dsh-storage': ['存储核心', '键值存储服务'],
      '@deepseek-ai/dsh-storage-json': ['JSON 存储', '键值的 JSON 落盘'],
      '@deepseek-ai/dsh-storage-domain': ['领域存储', '按领域划分的存储'],
      '@deepseek-ai/dsh-message-feedback': ['消息反馈', '点赞/反馈消息'],
      '@deepseek-ai/dsh-session-log-export': ['会话导出', '会话日志导出 ZIP'],
      '@deepseek-ai/dsh-workspace': ['工作区', '工作目录的注册与切换'],
      '@deepseek-ai/dsh-session-projection-cache': ['投影缓存', '会话投影缓存'],
      '@deepseek-ai/dsh-session-stats': ['会话统计', '轮次/步数/Token 统计'],
      '@deepseek-ai/dsh-host-directory-picker-auto': ['目录选择器', '选择工作目录'],
      '@deepseek-ai/dsh-host-plugin-inventory': ['插件清单服务', '主机插件清单查询'],
      '@deepseek-ai/dsh-host-apiproxy': ['主机 API 代理', '主机接口代理服务'],
      '@deepseek-ai/dsh-cordis-host-runner': ['主机运行器', '浏览器侧主机接口运行环境'],
      '@deepseek-ai/dsh-web-app/startup': ['Web 启动', 'Web 服务启动配置'],
      '@deepseek-ai/dsh-host-webserver': ['Web 服务器', 'HTTP 服务与静态资源'],
      '@deepseek-ai/dsh-web-app': ['Web 应用', 'Web 界面运行环境'],
      '@deepseek-ai/dsh-client-hmr': ['客户端热更新', '前端插件热重载'],
      '@deepseek-ai/dsh-client-modules': ['客户端模块服务', '前端插件的分发与加载'],
      '@deepseek-ai/dsh-client-connection': ['客户端连接', '浏览器与主机的连接'],
      '@deepseek-ai/dsh-api-remotes': ['API 远程调用', '前端调用主机接口'],
      '@deepseek-ai/dsh-client-runtime': ['客户端运行时', '前端运行时基础服务'],
      '@deepseek-ai/dsh-cordis-client-runner': ['客户端运行器', '前端插件运行环境'],
      '@deepseek-ai/dsh-client-ui-theme': ['主题界面', '界面主题切换'],
      '@deepseek-ai/dsh-client-locale': ['语言界面', '界面语言切换（中/英）'],
      '@deepseek-ai/dsh-client-ui-layout': ['布局界面', '整体界面布局'],
      '@deepseek-ai/dsh-client-ui-sidebar': ['侧边栏', '左侧导航栏'],
      '@deepseek-ai/dsh-client-ui-settings': ['设置中心', '设置页框架'],
      '@deepseek-ai/dsh-client-ui-settings-general': ['通用设置', '通用偏好设置页'],
      '@deepseek-ai/dsh-client-ui-settings-models': ['模型设置', '模型提供方设置页'],
      '@deepseek-ai/dsh-client-ui-settings-plugin-inventory': ['插件列表页', '已挂载插件清单页面'],
      '@deepseek-ai/dsh-client-ui-conversation': ['对话界面', '聊天主界面'],
      '@deepseek-ai/dsh-client-ui-tool': ['工具界面', '工具调用展示'],
      '@deepseek-ai/dsh-client-ui-cordis': ['插件诊断界面', 'Cordis 插件诊断'],
      '@deepseek-ai/dsh-client-ui-workflow-run': ['工作流界面', '工作流运行展示'],
      '@deepseek-ai/dsh-client-ui-deliverables': ['交付物界面', '产出文件展示'],
      '@deepseek-ai/dsh-client-ui-workspace': ['工作区界面', '工作区面板'],
      '@deepseek-ai/dsh-client-ui-input-trigger': ['输入触发器', '斜杠/提及输入菜单'],
      '@deepseek-ai/dsh-client-ui-commands': ['命令界面', '斜杠命令菜单'],
      '@deepseek-ai/dsh-client-ui-skill': ['技能界面', '技能展示组件'],
      '@deepseek-ai/dsh-client-ui-subagent': ['子智能体界面', '子智能体面板'],
      '@deepseek-ai/dsh-client-ui-jobs': ['任务界面', '后台任务面板'],
      '@deepseek-ai/dsh-client-ui-goal': ['目标界面', '目标展示面板'],
      '@deepseek-ai/dsh-client-ui-message-feedback': ['消息反馈界面', '消息反馈按钮'],
      '@deepseek-ai/dsh-client-ui-model-selection': ['模型选择器', '会话模型选择下拉'],
      '@deepseek-ai/dsh-client-ui-permission-presets': ['权限选择器', '权限预设切换'],
      '@deepseek-ai/dsh-client-ui-agent-preset': ['智能体预设界面', 'Agent 预设管理'],
      '@deepseek-ai/dsh-client-ui-settings-plugins': ['插件配置页', '插件参数配置页'],
      '@deepseek-ai/dsh-client-ui-plan': ['计划模式界面', '计划审批展示'],
      '@deepseek-ai/dsh-client-ui-user-questions': ['提问界面', '向用户提问的弹窗'],
      '@deepseek-ai/dsh-client-ui-trajectory': ['轨迹界面', '运行轨迹/时间线'],
      '@deepseek-ai/dsh-agent-presets': ['智能体预设核心', 'Agent 预设的定义与切换'],
      'cordis:include': ['加载层(include)', 'Cordis 配置树的 include 层'],
      '@deepseek-ai/dsh-persona': ['人格预设', 'Agent 人格与说话风格'],
      '@deepseek-ai/dsh-tool-ask-user': ['提问工具', 'Agent 向用户提问的工具'],
      '@deepseek-ai/dsh-tool-cordis': ['Cordis 工具', 'Agent 动态定义/运行插件的工具'],
      '@deepseek-ai/dsh-host-directory-picker-native': ['本机目录选择器', '系统原生目录选择对话框'],
      '@deepseek-ai/dsh-client-ui-directory-picker-native': ['本机目录选择界面', '目录选择器的前端组件'],
      '@deepseek-ai/dsh-client-web': ['Web 客户端', 'Web 前端入口'],
      '@deepseek-ai/dsh-client-web-react': ['Web React 框架', 'React 前端框架'],
      '@deepseek-ai/dsh-web-frontend': ['Web 前端', '前端静态资源'],
      // 已安装的第三方插件
      '@linxin666/dsh-remote-web-ui': ['远程访问', '手机扫码/局域网二维码远程打开 Web 界面'],
      '@liustack/modlens': ['ModLens 视觉桥', '读图与 OCR（截屏、图表、扫描件）'],
      '@anionex/dsh-vision-toolkit': ['视觉工具包', '截图/识别/取色等视觉工程工具'],
      'dsh-inline-images': ['内联图片(旧)', '会话中直接显示图片（已被 dsh-image-inline 替代）'],
      'dsh-image-inline': ['内联图片', '会话中直接显示本地图片，支持放大查看'],
      'dsh-session-manager': ['会话删除', '侧栏三点菜单删除会话/工作区记录（二次确认）'],
      '@dsh-external/dsh-plugin-tts': ['语音播报', '文本转语音朗读'],
      'dsh-mobile-gate': ['手机网关', '局域网手机访问网关（3088 端口）'],
      'dsh-cost-line': ['费用统计行', '按模型显示会话真实费用（价格来自官方定价页）'],
      'deepseek-harness-zh_pro': ['DSH 中文增强', '界面残留英文补全、统计全显示等'],
      'dsh-zh-more': ['DSH 中文增强补全', '命令名与插件说明中文化（本插件）'],
    };

    // 短名 → 完整名（首个定义者生效），供无完整名场景回退
    const SHORT = {};
    (function buildShort() {
      for (const key of Object.keys(PLUGIN_INFO)) {
        const s = shortName(key);
        if (s !== '' && !(s in SHORT)) SHORT[s] = key;
      }
    })();

    function shortName(name) {
      return (name.startsWith('@') ? name.slice(name.indexOf('/') + 1) : name)
        .replace(/^cordis:/, '').replace(/^cordis-plugin-/, '')
        .replace(/^dsh-(?:host-|client-)?/, '');
    }

    function lookupPlugin(entry) {
      if (entry === null || entry === '') return undefined;
      if (Object.prototype.hasOwnProperty.call(PLUGIN_INFO, entry)) return PLUGIN_INFO[entry];
      const full = SHORT[shortName(entry)];
      return full === undefined ? undefined : PLUGIN_INFO[full];
    }

    // ============ 语言判断 ============
    function isZh(locale) {
      try {
        return typeof locale.getLocale === 'function' && locale.getLocale().active === 'zh';
      } catch (e) {
        return false;
      }
    }

    const ORIG = 'data-' + MARK + '-orig';

    // ============ 显示模式（localStorage 持久化 + 设置分区） ============
    const SETTINGS_NS = 'dsh-zh-more-settings';
    const MODE_KEY = MARK + ':mode';
    const MODES = ['zh', 'both', 'off'];

    const SETTINGS_ZH = {
      nav: '翻译设置',
      'mode.zh': '只显示中文',
      'mode.zh.desc': '命令名与插件名只显示中文（默认）',
      'mode.both': '中英都显示',
      'mode.both.desc': '中文为主，英文跟在后面',
      'mode.off': '不翻译',
      'mode.off.desc': '保持英文原样，本插件的汉化全部关闭',
    };
    const SETTINGS_EN = {
      nav: 'Translation',
      'mode.zh': 'Chinese only',
      'mode.zh.desc': 'Show command and plugin names in Chinese only (default)',
      'mode.both': 'Chinese + English',
      'mode.both.desc': 'Chinese first, English after it',
      'mode.off': 'No translation',
      'mode.off.desc': 'Keep the original English; disables all translation from this plugin',
    };

    function readMode() {
      try {
        const v = typeof localStorage === 'undefined' ? null : localStorage.getItem(MODE_KEY);
        if (v === 'zh' || v === 'both' || v === 'off') return v;
      } catch (e) { /* 存储不可用时用默认值 */ }
      return 'zh';
    }
    let modeSnapshot = readMode();
    const modeListeners = [];
    const modeStore = {
      getSnapshot: function () { return modeSnapshot },
      subscribe: function (cb) {
        modeListeners.push(cb);
        return function () {
          const i = modeListeners.indexOf(cb);
          if (i !== -1) modeListeners.splice(i, 1);
        };
      },
      set: function (mode) {
        if (mode === modeSnapshot) return;
        modeSnapshot = mode;
        try { if (typeof localStorage !== 'undefined') localStorage.setItem(MODE_KEY, mode) } catch (e) { /* 忽略 */ }
        for (const cb of modeListeners.slice()) cb();
      },
    };

    const modeSectionStyle = { padding: '4px 0', display: 'flex', flexDirection: 'column', gap: '14px' };
    const modeRowStyle = {
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px',
      padding: '10px 12px', borderRadius: '10px',
      border: '1px solid rgba(127, 127, 127, 0.28)', background: 'rgba(127, 127, 127, 0.06)',
    };
    const modeTitleStyle = { fontSize: 14, lineHeight: '20px', color: 'var(--dsw-alias-label-primary, inherit)' };
    const modeDescStyle = { fontSize: 12, lineHeight: '18px', color: 'var(--dsw-alias-label-tertiary, #666)' };
    const radioStyle = function (on) {
      return {
        width: 20, height: 20, borderRadius: 10, flex: 'none', padding: 0, cursor: 'pointer',
        border: '2px solid ' + (on ? '#4D6BFE' : 'rgba(127, 127, 127, 0.5)'),
        background: on ? '#4D6BFE' : 'transparent',
        boxShadow: on ? 'inset 0 0 0 4px #ffffff' : 'none',
        transition: 'background 0.15s, box-shadow 0.15s',
      };
    };

    const ModeSettingsSection = function (props) {
      const t = props.t;
      const mode = React.useSyncExternalStore(modeStore.subscribe, modeStore.getSnapshot);
      const rows = MODES.map(function (m) {
        const active = mode === m;
        return React.createElement('div', { key: m, style: modeRowStyle },
          React.createElement('div', { style: { minWidth: 0 } },
            React.createElement('div', { style: modeTitleStyle }, t('mode.' + m)),
            React.createElement('div', { style: modeDescStyle }, t('mode.' + m + '.desc'))),
          React.createElement('button', {
            type: 'button', role: 'radio', 'aria-checked': active, 'aria-label': t('mode.' + m),
            onClick: function () { modeStore.set(m) }, style: radioStyle(active),
          }));
      });
      return React.createElement('div', { style: modeSectionStyle }, rows);
    };

    // ============ 样式 ============
    function injectStyle() {
      if (document.getElementById(MARK + '-style') !== null) return;
      const style = document.createElement('style');
      style.id = MARK + '-style';
      style.textContent =
        // 卡片头部允许换行布局：标题独占一行（不被说明文字挤压），说明文字占满第二行并自动换行
        'li[data-plugin-entry]>button{flex-wrap:wrap}' +
        '.' + MARK + '-desc{' +
        'color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;' +
        'flex:1 1 100%;min-width:0;white-space:normal;overflow-wrap:anywhere;' +
        'margin-top:-4px}' +
        // 侧边栏底部编排修复（dsh-ui-orchestration）：官方 Cordis 徽章按钮（dsh-client-ui-cordis 的
        // cordis-panel 项）在宽侧栏下占满整行（width:100%），与 remote-web-ui 的
        // 「检查更新 + 移动端远程控制」图标行挤在同一 flex 行（nowrap）中导致溢出裁切，
        // 「检查更新」按钮被挤出侧栏不可见。这里让徽章改为弹性伸缩共享该行，图标行固定不收缩。
        '[data-slot="sidebar.footer.action"] .Nqubda_layer{flex:1 1 0%;width:auto;min-width:0}' +
        '[data-slot="sidebar.footer.action"] .Nqubda_layer.Nqubda_rail{flex:none;width:36px;height:36px;margin:0}' +
        '[data-slot="sidebar.footer.action"] .uw-Msq_entryRow{flex:none}' +
        // 插件列表页：分类标签栏 + 备注徽章
        '.' + MARK + '-tabs{display:flex;flex-wrap:wrap;gap:6px;padding:2px;}' +
        '.' + MARK + '-tab{' +
        'border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);' +
        'color:var(--dsw-alias-label-secondary);border-radius:999px;padding:3px 11px;' +
        'font-size:12px;line-height:18px;cursor:pointer;white-space:nowrap;' +
        'transition:background .15s,color .15s}' +
        '.' + MARK + '-tab:hover{background:var(--dsw-alias-interactive-bg-hover)}' +
        '.' + MARK + '-tab-active{' +
        'background:var(--dsw-alias-state-business-primary,#4D6BFE);border-color:transparent;color:#fff}' +
        '.' + MARK + '-badge{border-radius:5px;padding:1px 6px;font-size:11px;line-height:16px;white-space:nowrap;border:1px solid}' +
        '.' + MARK + '-badge-official{' +
        'color:var(--dsw-alias-state-business-primary,#4D6BFE);' +
        'border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4D6BFE) 45%,transparent);' +
        'background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4D6BFE) 10%,transparent)}' +
        '.' + MARK + '-badge-self{' +
        'color:#2e9e5b;border-color:rgba(46,158,91,.45);background:rgba(46,158,91,.1)}' +
        '.' + MARK + '-badge-third{' +
        'color:#c7771a;border-color:rgba(199,119,26,.45);background:rgba(199,119,26,.1)}';
      (document.head || document.documentElement).appendChild(style);
    }

    // ============ 插件分类与备注徽章（插件列表页） ============
    // 分类从非专业用户视角规划：按「它是干什么的」分，而非按技术分层。
    const CATEGORY_LABELS = {
      all: '全部', sys: '系统', ui: '界面', model: '模型', tool: '工具', sec: '安全', enh: '增强',
    };
    const CATEGORY_ORDER = ['all', 'sys', 'ui', 'model', 'tool', 'sec', 'enh'];
    const CATEGORY_OVERRIDE = {
      'dsh-mobile-gate': 'enh', 'dsh-cost-line': 'enh', 'dsh-zh-more': 'enh',
      'deepseek-harness-zh_pro': 'enh', '@dsh-external/dsh-plugin-tts': 'enh',
      '@linxin666/dsh-remote-web-ui': 'enh',
      'dsh-image-inline': 'ui', 'dsh-inline-images': 'ui',
      '@deepseek-ai/dsh-message-feedback': 'ui',
      '@liustack/modlens': 'tool', '@anionex/dsh-vision-toolkit': 'tool',
      'dsh-session-manager': 'sys',
    };
    function categorize(moduleName) {
      if (moduleName === 'cordis:include') return 'sys';
      if (Object.prototype.hasOwnProperty.call(CATEGORY_OVERRIDE, moduleName)) return CATEGORY_OVERRIDE[moduleName];
      if (moduleName.startsWith('@deepseek-ai/')) {
        const m = moduleName.slice('@deepseek-ai/'.length);
        if (m.startsWith('dsh-client')) return 'ui';
        if (m.startsWith('dsh-tool-') || m.startsWith('dsh-command-') || m.startsWith('dsh-skill') || m.startsWith('dsh-workflow')) return 'tool';
        if (m === 'dsh-web' || m.startsWith('dsh-web-search') || m === 'dsh-tools') return 'tool';
        if (m.startsWith('dsh-llm') || m === 'dsh-agent-default-model') return 'model';
        if (m.includes('sandbox') || m === 'dsh-user-approval' || m.startsWith('dsh-permission') || m.startsWith('dsh-credentials') || m === 'dsh-fs-observation-policy') return 'sec';
        return 'sys';
      }
      return 'enh';
    }
    // 备注徽章：官方（DSH 官方组件）/ 自研（自己写的）/ 第三方（社区插件）
    const SELF_MADE = new Set(['dsh-zh-more', 'dsh-image-inline']);
    const BADGE_LABELS = { official: '官方', self: '自研', third: '第三方' };
    function badgeOf(moduleName) {
      if (moduleName === null || moduleName === '') return null;
      if (SELF_MADE.has(moduleName)) return 'self';
      if (moduleName.startsWith('@deepseek-ai/') || moduleName === 'cordis:include') return 'official';
      return 'third';
    }
    // 当前选中的分类（localStorage 持久化）
    const CAT_KEY = MARK + ':cat';
    function readCat() {
      try {
        const v = typeof localStorage === 'undefined' ? null : localStorage.getItem(CAT_KEY);
        if (CATEGORY_LABELS[v] !== undefined) return v;
      } catch (e) { /* 忽略 */ }
      return 'all';
    }
    let catSnapshot = readCat();

    // 卡片完整包名（标题 title 属性，data-plugin-entry 是 loader 条目 id）
    function cardModuleName(li) {
      const strong = li === null ? null : li.querySelector('[class*="cardTitle"]');
      if (strong === null) return null;
      const full = strong.getAttribute('title');
      return full !== null && full !== '' ? full : strong.textContent.trim();
    }

    // 注入分类标签栏（插件列表页顶部，搜索框之前）
    function ensureTabBar(root) {
      if (typeof root.querySelector !== 'function') return;
      const firstCard = root.querySelector('li[data-plugin-entry]');
      if (firstCard === null) return;
      const section = firstCard.closest('[class*="_section"]');
      if (section === null || section.querySelector('.' + MARK + '-tabs') !== null) return;
      const tabbar = document.createElement('div');
      tabbar.className = MARK + '-tabs';
      tabbar.setAttribute('role', 'tablist');
      tabbar.setAttribute('aria-label', '插件分类');
      for (const key of CATEGORY_ORDER) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(key === catSnapshot));
        btn.dataset.cat = key;
        btn.className = MARK + '-tab' + (key === catSnapshot ? ' ' + MARK + '-tab-active' : '');
        btn.textContent = CATEGORY_LABELS[key];
        btn.addEventListener('click', function () {
          catSnapshot = key;
          try { if (typeof localStorage !== 'undefined') localStorage.setItem(CAT_KEY, key) } catch (e) { /* 忽略 */ }
          applyCategoryFilter(document.body);
          const bar = document.querySelector('.' + MARK + '-tabs');
          if (bar !== null) {
            const tabs = bar.querySelectorAll('[role="tab"]');
            for (const t of tabs) {
              const on = t.dataset.cat === key;
              t.classList.toggle(MARK + '-tab-active', on);
              t.setAttribute('aria-selected', String(on));
            }
          }
        });
        tabbar.appendChild(btn);
      }
      const search = section.querySelector('[class*="_search"]');
      if (search !== null) search.parentElement.insertBefore(tabbar, search);
      else section.insertBefore(tabbar, section.firstChild);
    }

    // 按当前分类筛选卡片并刷新标签计数
    function applyCategoryFilter(root) {
      if (typeof root.querySelectorAll !== 'function') return;
      const counts = {};
      for (const key of CATEGORY_ORDER) counts[key] = 0;
      const cards = root.querySelectorAll('li[data-plugin-entry]');
      for (const li of cards) {
        const name = cardModuleName(li);
        const cat = categorize(name === null ? '' : name);
        counts.all += 1;
        counts[cat] = (counts[cat] || 0) + 1;
        li.style.display = (catSnapshot === 'all' || cat === catSnapshot) ? '' : 'none';
      }
      const bar = root.querySelector('.' + MARK + '-tabs');
      if (bar === null) return;
      const tabs = bar.querySelectorAll('[role="tab"]');
      for (const btn of tabs) {
        const key = btn.dataset.cat;
        const n = counts[key] || 0;
        btn.textContent = key === 'all' ? CATEGORY_LABELS[key] + ' ' + n : CATEGORY_LABELS[key] + ' ' + n;
        const on = key === catSnapshot;
        btn.classList.toggle(MARK + '-tab-active', on);
        btn.setAttribute('aria-selected', String(on));
      }
    }

    // 给每张插件卡片注入备注徽章（官方/自研/第三方）
    function upgradeBadges(root) {
      if (typeof root.querySelectorAll !== 'function') return;
      const cards = root.querySelectorAll('li[data-plugin-entry]');
      for (const li of cards) {
        if (li.querySelector('.' + MARK + '-badge') !== null) continue;
        const name = cardModuleName(li);
        const bKey = badgeOf(name);
        if (bKey === null) continue;
        const trailing = li.querySelector('[class*="cardTrailing"]');
        if (trailing === null) continue;
        const badge = document.createElement('span');
        badge.className = MARK + '-badge ' + MARK + '-badge-' + bKey;
        badge.textContent = BADGE_LABELS[bKey];
        trailing.insertBefore(badge, trailing.firstChild);
      }
    }

    // 英文界面清理：移除标签栏与徽章，恢复卡片显示
    function cleanupNonZh(root) {
      if (typeof root.querySelectorAll !== 'function') return;
      const bar = root.querySelector('.' + MARK + '-tabs');
      if (bar !== null) bar.remove();
      const badges = root.querySelectorAll('.' + MARK + '-badge');
      for (const b of badges) b.remove();
      const cards = root.querySelectorAll('li[data-plugin-entry]');
      for (const li of cards) li.style.display = '';
    }

    // ============ 插件清单卡片 ============
    function upgradeInventory(root, mode) {
      if (typeof root.querySelectorAll !== 'function') return;
      const cards = root.querySelectorAll('li[data-plugin-entry]');
      for (const li of cards) {
        const strong = li.querySelector('[class*="cardTitle"]') || li.querySelector('strong');
        if (strong === null) continue;
        // 完整包名在标题的 title 属性里；data-plugin-entry 是 loader 条目 id（如 include:llm）
        const fullName = strong.getAttribute('title');
        let info = fullName === null || fullName === '' ? undefined : lookupPlugin(fullName);
        if (info === undefined) info = lookupPlugin(strong.textContent.trim());
        if (info === undefined) continue;
        const orig = strong.getAttribute(ORIG);
        if (orig === null) strong.setAttribute(ORIG, strong.textContent);
        strong.textContent = info[0];
        // 只显示中文 → 用途；中英都显示 → 用途 · 英文名
        const en = strong.getAttribute(ORIG) || '';
        const descText = mode === 'both' ? info[1] + ' · ' + en : info[1];
        const existing = li.querySelector('.' + MARK + '-desc');
        if (existing === null) {
          const desc = document.createElement('span');
          desc.className = MARK + '-desc';
          desc.textContent = descText;
          strong.insertAdjacentElement('afterend', desc);
        } else if (existing.textContent !== descText) {
          existing.textContent = descText;
        }
      }
    }

    function revertInventory(root) {
      if (typeof root.querySelectorAll !== 'function') return;
      const cards = root.querySelectorAll('li[data-plugin-entry]');
      for (const li of cards) {
        const strong = li.querySelector('[class*="cardTitle"]') || li.querySelector('strong');
        if (strong !== null) {
          const orig = strong.getAttribute(ORIG);
          if (orig !== null) {
            strong.textContent = orig;
            strong.removeAttribute(ORIG);
          }
        }
        const descs = li.querySelectorAll('.' + MARK + '-desc');
        for (const d of descs) d.remove();
      }
    }

    // ============ 斜杠命令菜单 ============
    const MENU_NAME_RE = /^\/?([a-z][a-z0-9_-]{1,30})$/;

    function upgradeMenu(root, mode) {
      if (typeof root.querySelectorAll !== 'function') return;
      const spans = root.querySelectorAll('[class*="itemName"]');
      for (const span of spans) {
        if (span.children.length > 0) continue;
        const raw = span.textContent;
        const m = MENU_NAME_RE.exec(raw);
        if (m === null) continue;
        const zh = COMMAND_NAMES[m[1]];
        if (zh === undefined) continue;
        if (span.getAttribute(ORIG) !== null) continue;
        span.setAttribute(ORIG, raw);
        const item = span.parentElement;
        const descEl = item === null ? null : item.querySelector('[class*="itemDescription"]');
        if (mode === 'both') {
          // 中英都显示：命令名行 = 中文 + 英文命令，说明行保持原样
          span.textContent = zh + ' /' + m[1];
        } else {
          // 只显示中文：命令名行 = 中文，英文命令移到说明行开头
          if (descEl !== null) {
            if (descEl.getAttribute(ORIG) === null) descEl.setAttribute(ORIG, descEl.textContent);
            const prefix = '/' + m[1] + ' · ';
            if (!descEl.textContent.startsWith(prefix)) descEl.textContent = prefix + descEl.textContent;
          }
          span.textContent = descEl === null ? zh + '（/' + m[1] + '）' : zh;
        }
      }
    }

    function revertMenu(root) {
      if (typeof root.querySelectorAll !== 'function') return;
      const spans = root.querySelectorAll('[class*="itemName"]');
      for (const span of spans) {
        const orig = span.getAttribute(ORIG);
        if (orig !== null) {
          span.textContent = orig;
          span.removeAttribute(ORIG);
        }
        const item = span.parentElement;
        const descEl = item === null ? null : item.querySelector('[class*="itemDescription"]');
        if (descEl !== null) {
          const o = descEl.getAttribute(ORIG);
          if (o !== null) {
            descEl.textContent = o;
            descEl.removeAttribute(ORIG);
          }
        }
      }
    }

    // ============ 主循环：观察 DOM 变化，按语言与模式升级/还原 ============
    function apply(ctx) {
      const locale = ctx.locale;
      if (locale === undefined || typeof document === 'undefined') return;
      injectStyle();

      // 注册「翻译设置」分区（settings.section，id dsh-zh-more-settings）
      if (ctx.slots !== undefined && typeof ctx.slots.inject === 'function') {
        if (ctx.locale !== undefined && typeof ctx.locale.register === 'function') {
          ctx.effect(function () {
            ctx.locale.register(SETTINGS_NS, { zh: SETTINGS_ZH, en: SETTINGS_EN })
          }, MARK + ': settings dictionaries')
        }
        const t = (ctx.locale !== undefined && typeof ctx.locale.bind === 'function')
          ? ctx.locale.bind(SETTINGS_NS)
          : function (key) { return SETTINGS_ZH[key] !== undefined ? SETTINGS_ZH[key] : key }
        ctx.slots.inject('settings.section', function () {
          return ctx.slots.register({
            name: 'settings.section',
            id: 'dsh-zh-more-settings',
            order: 51,
            label: function () { return t('nav') },
            locale: SETTINGS_NS,
          }, function () {
            return React.createElement(ModeSettingsSection, { t: t })
          })
        })
      }

      const runPass = () => {
        if (document.body === null) return;
        const zh = isZh(locale);
        if (zh) {
          // 插件列表页：分类标签栏 + 备注徽章 + 按分类筛选（独立于翻译模式）
          ensureTabBar(document.body);
          upgradeBadges(document.body);
          applyCategoryFilter(document.body);
        } else {
          cleanupNonZh(document.body);
        }
        const mode = zh ? modeStore.getSnapshot() : 'off';
        if (mode === 'off') {
          revertInventory(document.body);
          revertMenu(document.body);
        } else {
          upgradeInventory(document.body, mode);
          upgradeMenu(document.body, mode);
        }
      };

      let scheduled = false;
      const schedule = () => {
        if (scheduled) return;
        scheduled = true;
        const raf = typeof requestAnimationFrame === 'function'
          ? requestAnimationFrame : (fn) => setTimeout(fn, 16);
        raf(() => {
          scheduled = false;
          runPass();
        });
      };

      const observer = new MutationObserver(() => schedule());
      const start = () => {
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        runPass();
        if (typeof locale.subscribe === 'function') locale.subscribe(() => schedule());
        // 模式切换：先完整还原（清除 ORIG 标记与说明行），再按新模式重新升级
        const offMode = modeStore.subscribe(() => {
          if (document.body === null) return;
          revertInventory(document.body);
          revertMenu(document.body);
          schedule();
        });
        return () => { observer.disconnect(); offMode(); };
      };

      if (document.body !== null) {
        start();
      } else {
        document.addEventListener('DOMContentLoaded', start, { once: true });
      }
    }

    exports.inject = ['locale', 'slots'];
    exports.apply = apply;
    return module.exports;
  },
});
