# 小鲸鱼角标 · 一键回到回答开头

`@feiyufeiyufeiyu/dsh-chat-scroll-lock`

> 本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

小鲸鱼来陪你读长回答啦～ 给 DSH（DeepSeek Harness）的对话流添上软乎乎的视觉小标记：

- 🍚 **中途插话**：每条过程回复的首行蹲着一只白白软软的小米饭碗。
- 🐳 **最终回答**：正经回答的首行趴着一只蓝盈盈的小鲸鱼，还会乖乖钉在聊天视口顶部，往下滚也不被顶走。
- 🔙 **转到小按钮**：钉住的那行带着一颗小按钮，点一下嗖地回到回答开头；要是你已经在开头了，它就调皮地跳到末尾，保证每次点都有反应。

长回答、连串工具调用时，一眼分清哪句是插话、哪句是小鲸鱼的正经回答～

![小鲸鱼角标预览](docs/preview.svg)

**一句话价值**：装上一个软乎乎的鲸鱼/米饭角标，长回答里一眼分清「过程插话」和「最终回答」，还能一键跳回回答开头。

## 安装

**方式一：插件市场索引（推荐）**

在 DSH 插件中心（Discover）添加这个索引源：

```
https://unpkg.com/@feiyufeiyufeiyu/dsh-chat-scroll-lock/market-index.json
```

然后搜索 `小鲸鱼` 或 `scroll-lock` 安装最新版。

**方式二：命令行**

```bash
dsh plugin --profile web add @feiyufeiyufeiyu/dsh-chat-scroll-lock
```

（想锁死版本：`dsh plugin --profile web add @feiyufeiyufeiyu/dsh-chat-scroll-lock@4.0.2`；`-profile` 按你实际使用的 profile 名调整。）

## 兼容与分类

- 能力分类：界面与体验 `interface` / 对话界面、滚动定位、视觉角标
- 兼容：DSH >= 0.2.2-rc.5，Node.js >= 20；浅色/深色主题均可
- 权限：只监听对话 DOM 的渲染变化并加角标，不联网、不写文件、不改 DSH 自身文件
- 已知限制：通过 DSH 内部 `data-chat-*` 属性识别「过程插话 / 最终回答」，DSH 升级若改动这些属性，角标和钉住会暂时失效，等插件适配

## 💬 用得顺不顺？跟小鲸鱼说说

装了之后有任何想法，直接到仓库开个小 Issue，惊鸿客会收到提醒：

- 想让角标换个表情、跳转换个手感、加新玩法 → [提个 Issue](https://github.com/yyywaiwaiwia/dsh-chat-scroll-lock/issues/new)
- 角标没出现、按钮点了没反应 → 也提 Issue，顺手带上 DSH 版本和系统，好排查

你的每一条意见小鲸鱼都会认真看～

## 本地开发

```bash
node --check index.js && node --check client.js
```

图标与内置鲸鱼/米饭位图均为本项目原创自绘。

## License

MIT
