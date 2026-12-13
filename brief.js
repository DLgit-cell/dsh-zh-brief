// Shared by the Host and the generated browser entry. All input is display text.
const hand = new Map(Object.entries({
  '@local/dsh-zh-brief':'在插件市场和已安装列表中，用一句中文说明插件的用途',
  'dshmarket':'浏览、搜索、安装和更新社区插件',
  'dsh-progress-rules':'让 AI 定期汇报长任务进度，遇到关键疑问先向你确认',
  '@adamaik/dsh-better-display':'折叠思考和工具调用，让对话中的正文更好读',
  'dsh-ego-browser':'让 AI 在浏览器中打开网页、点击、填表和截图',
  'dsh-windows-mcp':'让 AI 截图并操作 Windows 桌面、窗口和剪贴板',
  'dsh-bili-scroll':'自动浏览 B 站、阅读字幕并整理每日推荐',
  'dsh-context':'查看上下文占用、用量统计和多个智能体的协作情况',
  'dsh-soul-md':'按工作区或会话管理 AI 的人设和长期记忆',
  'dsh-see-now':'让 AI 观察屏幕或摄像头，只分析发生变化的画面',
  'dsh-token-diet':'统计 Token 用量和费用，按会话设置预算上限',
  'dsh-plugin-iot-thinking':'按会话或预设选择如何改写和整理模型输出的思考段落',
  'agnes-media':'用文字或参考素材生成图片和视频，也能编辑图片',
  'billion-context':'压缩长对话中的旧内容，减少上下文占用',
  'cc-safety-net':'执行前拦截危险的文件、Git 操作和敏感文件访问',
  '@nagi-ovo/dsh-visualize':'把数据和想法做成聊天中的交互图表或独立网页',
  '@morlay/dsh-llm-openai-compatible':'在 DSH 中使用兼容 OpenAI 接口的模型服务',
  '@xmanrui/dsh-im':'把微信、QQ、飞书等聊天平台的消息接入 DSH',
  'surfcore':'把 QQ 和 B 站接入同一个助手，共用身份和记忆',
  'dsh-purge-community':'调整 DSH 的指令处理、操作审批和沙箱限制',
  'dsh-prompt-polish':'把简短的需求润色成目标和步骤更明确的提示词',
  'dsh-cold-boot':'启动时播放一段可跳过的科幻开机动画',
  '@anonyjcy/dsh-j-space':'给智能体增加认知模块，并保存和展示它的工作状态',
  'dsh-harness2':'让助手根据实际执行结果改进提示词、技能和脚本',
  'fishball-core':'集中照看其他 DSH 会话，并把需要你决定的问题转给你',
  'dsh-prompt-optimizer':'用 AI 澄清和优化提示词，先预览再填回草稿',
  'dsh-pluginlet':'把项目中的小插件变成独立的会话标签页',
  'dsh-user-input-markdown':'让你发出的消息也能显示 Markdown 格式和公式',
  'dsh-claude-effort-slider':'用五档滑块调整模型的推理强度',
  'dsh-question-note':'回答选择题时，可以给每个选项补充说明',
  'dsh-ai-world':'让 AI 在方块世界里自动建房、修路和种树',
  'dsh-heartprint':'设置助手的性格，让它记住重要经历、淡忘琐事',
  'dsh-kimino-theme':'为界面换上《你的名字。》风格的壁纸和玻璃主题',
  'dsh-fy-code-animation':'把中文文案做成动画场景并导出视频',
  'dsh-performance':'查看各插件和终端的资源占用，排查界面卡顿',
  'dsh-client-ui-model-seat':'把两个互不兼容的模型选择控件合并到输入框中',
  'dsh-billing-balance':'查看 DeepSeek 余额、火山方舟套餐额度和重置时间',
  'dsh-protect-eyes-skin':'把浅色和深色界面换成柔和的护眼绿配色',
  '@wufeng0105/dsh-enhance':'自定义系统提示词中的助手身份和角色说明',
  'dsh-context-proxy':'按需检索和读取已保存的对话历史片段',
  '@mzzsfy/dsh-keep-working':'在任务尚未完成时提醒提前停下的 AI 继续工作',
  'dsh-auto-memory':'自动分类保存偏好和项目信息，并在后续对话中引用',
  'mcp-simple-image':'用 StepFun 兼容接口根据文字生成图片',
  'opencode-tokenrhythm-image-mcp':'通过 TokenRhythm 根据提示词生成图片',
  'dsh-nuke-plugin':'提供带预览、撤销和异常恢复的插件卸载流程',
  'dsh-tool-ai-assist':'让助手把问题或指定目录的代码交给另一个模型分析',
  '@mzzsfy/dsh-tool-gate':'常用工具直接加载，其他工具等需要时再加载',
  'dsh-toolkit':'集成计算、编码转换、文本对比和数据处理等常用工具',
  'opencode-eyes':'借助 StepFun 视觉模型为纯文字助手解读图片',
  'opencode-eyes-nvidia':'用 NVIDIA NIM 提供的视觉模型分析图片',
  'opencode-ppocr-mcp':'在本机识别图片中的文字，无须上传文件',
  'dsh-office-bridge':'用本机 ONLYOFFICE 在侧边栏编辑文档、表格和演示文稿',
  'dsh-plugin-book-deconstruct':'输入书名和作者，让助手梳理全书的内容与要点',
  'dsh-lsp-packs#dsh-lsp-ts':'为 TypeScript 和 JavaScript 提供代码导航和语言服务',
  'dsh-autostart':'让 DSH 在登录 Windows 时自动启动',
  'dsh-privacy-shield':'在请求发送给模型前，用占位符替换敏感信息',
  '@jayyuen66/dsh-danger-guard':'按权限设置在执行高风险终端命令前进行检查和提醒',
  'dsh-mobile-access':'通过扫码和电脑端审批，让手机远程访问 DSH',
  'dsh-remote-access':'通过网络隧道让另一台设备的浏览器访问 DSH',
  'dsh-plugin-wiki-tools':'让助手在 Obsidian 知识库里查找、整理和更新笔记',
  'dsh-sql':'查询数据库并查看表结构、统计和运行状态',
  'dsh-wsl-cal':'只读查看日历和今天的日程',
  'dsh-wsl-pkg':'查看 npm、pip 和 Cargo 项目的依赖关系',
  'baicai-edu#learn':'通过快捷命令开启学习、复习和进度管理',
  'dsh-plugin-notoken':'登录辅助插件，会移除认证步骤，请注意访问风险',
  'dsh-preset-deep':'增加一种要求给出证据并检验假设的工作模式',
  'dsh-living':'让助手定时醒来、整理记忆并更新日记和人设',
  'milancat-bot':'用部门群聊分配任务，让多个智能体协作后统一汇报',
  'dsh-fishball-bundle':'在 DSH 中集中照看其他会话，处理提问和权限请求',
  'dsh-whale-girl':'在桌面显示会跟随任务进度做动作的鲸鱼女孩',
  'dsh-leike-pet':'在会话窗口放一只可以互动的像素桌宠'
}));
const han = s => typeof s === 'string' && /[\u3400-\u9fff]/u.test(s);
const str = s => typeof s === 'string' ? s.trim() : '';
const stop = s => s.replace(/[\s。；，：、！!？?…—·]+$/u, '');
const clean = s => str(s).slice(0, 1200).replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/gu,' ')
  .replace(/\[([^\]]{1,80})\]\([^)]*\)/gu,'$1').replace(/[`*]/gu,'').replace(/\s+/gu,' ').trim();

// Prefer a complete clause to a cut through a word, bracket or numbered list.
export function extract(input) {
  let text = clean(input).replace(/DeepSeek Harness/gi,'DSH');
  if (!han(text)) return '';
  const firstHan = text.search(/[\u3400-\u9fff]/u);
  if (firstHan > 18) {
    const tail = text.slice(firstHan);
    const fork = tail.match(/^的[^，：。]{0,16}[，：](.+)/u);
    if (fork && han(fork[1])) text=fork[1];
    else if (firstHan > 35 || /[.。!|·：:]\s*$/u.test(text.slice(0,firstHan))) text=tail;
  }
  text = text.replace(/^[\s.:·|—-]+/u,'').replace(/^(?:这是)?(?:一个|一款)(?:专为 DSH (?:设计|打造)的)?/u,'');
  let main = text.split(/[。！？；\n]|(?:\s+\|\s+)/u,1)[0].trim();
  if (!han(main)) main = text.slice(text.search(/[\u3400-\u9fff]/u)).split(/[。！？；]/u,1)[0];
  if (main.length > 34) main = main.replace(/（[^（）]{1,240}）|\([^()]{1,160}\)/gu,'').trim();
  const head = main.split(/：|——|\s+[—–]\s+/u,1)[0].trim();
  if (head.length >= 8 && han(head) && head.length <= 41 && !/(?:包括|提供|支持|功能|可以|实现|例如|如下|特色|用于|包含|涵盖|分别是)$/u.test(head)) main = head;
  else if (head.length < main.length && !han(head)) main = main.slice(head.length).replace(/^[\s：—–]+/u,'');
  if (main.length > 33) {
    const cuts = [...main.matchAll(/[，,：]|——|\s+—\s+|、(?:支持|并|可|还能|提供)/gu)].map(m=>m.index);
    const cut = cuts.find(i=>i>=14 && i<=44 && han(main.slice(0,i)) && !/[（(「《【“]/u.test(main.slice(0,i).replace(/「[^」]+」|《[^》]+》|【[^】]+】|“[^”]+”/gu,'')));
    if (cut) main = main.slice(0, cut);
  }
  if (main.length > 48) {
    const clauses = main.split(/[，；：]|——/u);
    const useful = clauses.find(s=>s.length>=10 && s.length<=45 && /^(?:让|自动|将|支持|可以|提供|通过|显示|把|帮|为|用|在|管理|查看|按|根据|从)/u.test(s));
    const first = clauses[0];
    if (useful) main=useful;
    else if (first.length>=8 && first.length<=70 && han(first)) main=first;
    else if (main.length>70) {
      const part = main.slice(0,56);
      const split = Math.max(part.lastIndexOf('、'),part.lastIndexOf('，'),part.lastIndexOf('＋'),part.lastIndexOf('（'));
      if (split>=12 && han(part.slice(0,split))) main=part.slice(0,split);
      else main=Array.from(main).slice(0,48).join('').replace(/\s+[a-z0-9./_@-]+$/iu,'')+'…';
    }
  }
  main = main.replace(/[\s，：；。—、]+$/u,'').trim();
  return han(main) && main.length >= 3 ? main : '';
}

// Narrow signals for English-only local packages not in the public index.
const topics = [
  [/\b(?:translate|translates|translation)\b.{0,35}\b(?:reasoning|thinking)\b/i,'翻译对话中显示的思考内容'],
  [/\b(?:text.to.speech|read.aloud|tts)\b/i,'把文本转换成语音朗读出来'],
  [/\b(?:speech.to.text|voice input|voice dictation|transcribe audio)\b/i,'把语音转成可以编辑的文字'],
  [/\b(?:session|chat|conversation) (?:search|finder)\b|\bsearch(?:es)? (?:past |across |your )*(?:chats|conversations|sessions)\b/i,'搜索以前的对话和会话记录'],
  [/\b(?:export|exports|save)\b.{0,32}\b(?:chats?|conversations?|sessions?|transcripts?)\b/i,'导出对话记录，方便保存和分享'],
  [/\b(?:context compaction|compress(?:es)? (?:chat |conversation )?(?:context|history))\b/i,'压缩对话历史，减少上下文占用'],
  [/\b(?:token (?:usage|counter|statistics)|usage dashboard|cost tracking)\b/i,'查看模型使用量或费用统计'],
  [/\b(?:browser automation|automate[sd]? (?:the )?browser|playwright mcp)\b/i,'让 AI 自动操作浏览器完成网页任务'],
  [/\b(?:screenshot tool|screen capture|take screenshots?)\b/i,'截取屏幕画面，方便在对话中查看'],
  [/\b(?:image generation|generate[sd]? images?|text.to.image)\b/i,'根据文字描述生成图片'],
  [/\b(?:theme|color scheme)\b/i,'更换 DSH 界面的配色和外观'],
  [/\b(?:long.term memory|persistent memory)\b/i,'让助手跨会话保存和使用长期记忆'],
  [/\b(?:desktop notifications?|notification sounds?)\b/i,'通过桌面通知或声音提醒你查看进展'],
  [/\b(?:task scheduler|scheduled tasks?|cron jobs?)\b/i,'按设定时间自动运行任务'],
  [/\b(?:terminal emulator|integrated terminal|persistent terminal)\b/i,'在 DSH 中打开和使用命令行终端']
];
export function summary(name, description, dictionary, alias, custom = false) {
  const id = str(name);
  if (!custom && hand.has(id)) return hand.get(id);
  if (!custom && hand.has(alias) && (!id.startsWith('@') || id.endsWith('/'+alias))) return hand.get(alias);
  const desc = typeof description === 'object' && description ? description : {};
  const raw = str(description) || str(desc.en);
  const chinese = [desc['zh-CN'],desc.zh,desc['zh-Hans'],raw].find(han);
  const fromText = extract(chinese);
  if (fromText) return fromText;
  if (!custom) {
    const cached = dictionary?.get(id) || dictionary?.get(str(alias));
    if (cached) return cached;
  }
  const signal = raw.slice(0,300) || id.replace(/[-_]+/gu,' ');
  if (/\b(?:no|not|without|disable[sd]?|block[sd]?)\b/i.test(signal)) return '';
  return topics.find(([pattern])=>pattern.test(signal))?.[1] || '';
}
export function prefix(brief, source) {
  const original = str(source);
  if (!brief || stop(original) === stop(brief)) return original || (brief && brief+'。');
  const sentence = brief + (brief.endsWith('…') ? '' : '。');
  if (original.startsWith(sentence) || original.startsWith(brief+'！') || original.startsWith(brief+'？')) return original;
  // Don't stack a near-identical short Chinese subtitle on top of itself.
  if (han(original.slice(0,18)) && (original.length<=48 || original.startsWith(brief) || clean(original).replace(/DeepSeek Harness/gi,'DSH').includes(brief))) return original;
  return original ? `${sentence}  ·  ${original}` : sentence;
}
