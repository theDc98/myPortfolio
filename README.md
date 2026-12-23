# myPortfolio
- Personal Info

## 中英文版

- 英文首页是 [`/en/`](http://localhost:4321/en/)，中文首页是 [`/zh/`](http://localhost:4321/zh/)。根路径和原来的无语言前缀地址会转到对应的英文页。
- 从顶部 **EN / 中文** 切换语言会打开同一页面的另一种语言版本。`#work`、`#game-journey` 和项目条目锚点也会随网址保留。
- 英文和中文共用视频、图片和项目顺序。在 [home.ts](src/data/home.ts) 中，首页英文资料使用 `profile`、`experience`、`education`，中文个人介绍使用 `zhHome.profile`。中文工作和教育经历来自 [resume-zh.ts](src/data/resume-zh.ts)。项目的英文简介在 `descriptionEn`，中文在 `description`。每款游戏的英文资料在条目本身，中文写在同一条目的 `zh` 对象中。
- 固定文字按页面存放在 [HomePage.astro](src/components/HomePage.astro)、[ProjectsPage.astro](src/components/ProjectsPage.astro) 和 [InfoPage.astro](src/components/InfoPage.astro)。导航文字在 [SiteHeader.astro](src/components/SiteHeader.astro) 的 `links` 中。

## 页面跳转关系

首页和全部子页面共用 [SiteHeader.astro](src/components/SiteHeader.astro)。左上角的 **CD / CHENG DING** 返回首页。当前所在的子页会在导航中加下划线。

| 顶部导航 | 英文页 / 中文页 | 首页正文中也能打开该页的入口 |
| --- | --- | --- |
| Experience | `/en/experience` / `/zh/experience` | 游戏经历下方的 **More experience** |
| Projects | `/en/projects` / `/zh/projects` | 项目区的 **All projects**，查看全部项目 |
| Game Studies | `/en/studies` / `/zh/studies` | 游戏轮播下方的 **Design explorations**、联系区的 **Game studies** |
| About | `/en/about` / `/zh/about` | 关于区的 **More about me** |
| Résumé | `/en/cv` / `/zh/cv` | 首屏的 **View résumé**、联系区的 **Résumé** |
| Contact | `/en/contact` / `/zh/contact` | 联系区的 **Get in touch**。填写 `profile.email` 后，这个入口会改为打开邮件应用，顶部 **Contact** 仍打开联系页。 |

- 首屏的 **Explore my work** 滚动到当前语言的首页项目区（例如 `/en/#work`），展示 The Virus Within 和 Origin Story。全部项目页底部的返回按钮也指向这里。
- 其余子页底部的 **查看项目** 会打开全部项目页。首页页脚的 **Back to top** 会滚动到首页顶部。
- 视频在卡片内播放。Origin Story 的标题箭头打开 itch.io 项目页。其他带 YouTube 链接的项目可通过标题箭头打开 YouTube。游戏轮播的左右箭头切换当前游戏。

## 首页文案编辑指南

在 VS Code 中打开 `myPortfolio` 文件夹。按 **Ctrl + Shift + F** 搜索网页上看到的一小段文字，或者用下面的表格直接找到文件。修改后按 **Ctrl + S**，再到浏览器检查效果。

### 按页面位置找文字

| 首页位置 | 搜索词或字段 | 编辑文件 |
| --- | --- | --- |
| 顶部标志 `CD / CHENG DING` | `profile.initials`、`profile.name`。姓名也会用于首页浏览器标签和页脚。 | [home.ts](src/data/home.ts) |
| 顶部导航 | `links` 中的 `en` 和 `zh` 字段。修改会同步到首页和所有子页。 | [SiteHeader.astro](src/components/SiteHeader.astro) |
| 首屏职业标签、大标题、个人介绍 | `profile.role`、`profile.headline`、`profile.intro`。大标题数组的两项分别对应第一行和第二行。 | [home.ts](src/data/home.ts) |
| 首屏按钮和流程文字 | `Explore my work`、`View résumé`、`Design · Prototype · Playtest · Iterate` | [HomePage.astro](src/components/HomePage.astro) |
| 项目区标题和链接 | 找到 `id="work-title"` 下的 `Projects`，以及 `All projects`。区块标题和导航里的同名文字可以分别修改。 | [HomePage.astro](src/components/HomePage.astro) |
| 项目名称和简介 | `projects` 中每项的 `title`、中文 `description` 和英文 `descriptionEn`。例如搜索 `Origin Story`。文案会同步到全部项目页。 | [home.ts](src/data/home.ts) |
| 关于区标签、标题和链接 | `About me`、`Curiosity,`、`made playable.`、`More about me` | [HomePage.astro](src/components/HomePage.astro) |
| 关于区右侧标题和正文 | `profile.aboutTitle` 和 `profile.about`。正文数组每一项是一段。 | [home.ts](src/data/home.ts) |
| 工作经历区标题和示例标签 | `Work experience`、`Sample background`。示例标签在工作经历区和教育区各有一处。 | [HomePage.astro](src/components/HomePage.astro) |
| 每条工作经历 | 中文编辑 `resumeZh.work`，英文编辑 `experience`。 | [resume-zh.ts](src/data/resume-zh.ts)、[home.ts](src/data/home.ts) |
| 教育区标题和示例标签 | `Education`、`Sample background` | [HomePage.astro](src/components/HomePage.astro) |
| 两段教育经历 | 中文编辑 `resumeZh.education`，英文编辑 `education`。`title` 是标题，`description` 是补充说明。 | [resume-zh.ts](src/data/resume-zh.ts)、[home.ts](src/data/home.ts) |
| 游戏轮播区标题、说明和固定标签 | `Gaming experience`、`Games I’ve played.`、标题下的说明、`Selected game`、`Platform`、`Playtime`、`Achievements`、`Status`、`Design explorations` | [GameJourney.astro](src/components/GameJourney.astro) |
| 轮播中的单款游戏资料 | `games` 中每项的 `title`、`genre`、`year`、`platform`、`note`，以及可选的 `playtime`、`achievements` 和 `status`。 | [home.ts](src/data/home.ts) |
| 更多经历链接 | `更多经历`、`More experience` | [HomePage.astro](src/components/HomePage.astro) |
| 联系区标题和链接 | `Have a project or an opportunity?`、`Let’s make something`、`worth playing.`、`Get in touch`、`Résumé`、`Game studies` | [HomePage.astro](src/components/HomePage.astro) |
| 联系邮箱 | 给 `profile.email` 填入邮箱后，首页会显示邮箱，并将链接改为打开邮件应用。留空时显示 `Get in touch` 并打开联系页。 | [home.ts](src/data/home.ts) |
| 页脚及浏览器标签 | `Back to top`、页脚版权格式、`<title>` 中的 `Game Design Portfolio`，以及 `<meta name="description">` 的网页简介。版权年份自动生成。 | [HomePage.astro](src/components/HomePage.astro) |

中文关于、经历和简历页共用 `resumeZh` 中的教育、工作、项目及技能资料。中文联系页的邮箱在同一个文件中。 [resume-zh.ts](src/data/resume-zh.ts)

中英文经历页的时间轴使用工作和项目条目中的 `period` 字段。中文编辑 `resumeZh`，英文编辑 `resumeEn`。 [resume-zh.ts](src/data/resume-zh.ts)、[resume-en.ts](src/data/resume-en.ts)

### 常用改法

**改按钮文字。** 在 [HomePage.astro](src/components/HomePage.astro) 搜索 `Explore my work`，只替换箭头前面的文字。例如改成下面这样，点击仍会滚动到首页项目区。

```astro
<a class="cta cta-primary" href="#work">See my projects <span aria-hidden="true">↓</span></a>
```

链接的 `href` 决定点击去哪里。`#work` 对应首页上 `id="work"` 的区域，`/projects` 对应全部项目页。只改显示文字时，保留标签、`href`、`id` 和花括号里的变量。

**改标题或正文。** 在 [home.ts](src/data/home.ts) 找到对应字段，替换引号里的内容即可。例如 `headline: ['Designing game systems.', 'Building memorable play.'],`。保留引号和逗号，英文里要用直撇号 `'` 时，可以把这段文字改用双引号包起来。在 `.astro` 文件中，`<br />` 是手动换行。

**调整首页展示的项目。** 在同一文件的 `projects` 中，`featured: true` 表示该项目会出现在首页。去掉这行后，它仍会出现在全部项目页。首页和全部项目页都按数组中的顺序显示。

### 其他可编辑文字

- `Skip to content` 在 [HomePage.astro](src/components/HomePage.astro)，按 Tab 聚焦时会显示。导航的 `Main navigation` 和姓名链接的 `aria-label` 在 [SiteHeader.astro](src/components/SiteHeader.astro)，供读屏软件使用。
- 游戏轮播的 `Previous game`、`Next game`、`Game covers` 和 `Select a game` 是 [GameJourney.astro](src/components/GameJourney.astro) 中的无障碍名称。
- 项目视频的 `Play on YouTube`、`Open the overview video` 和读屏名称在 [ProjectCard.astro](src/components/ProjectCard.astro)。本地播放器菜单中的「静音」「全屏」等由浏览器提供。视频和封面画面里自带的文字需要修改对应素材。

### 替换游戏经历区的游戏封面

1. 在 [home.ts](src/data/home.ts) 的 `games` 列表中搜索游戏名称，查看该条目的 `cover`。例如《赛博朋克 2077》的值是 `cyberpunk-2077.jpg`。
2. 将新封面放入 [public/images/home](public/images/home)，可以使用 JPG、PNG、WebP 或 AVIF。推荐 **7:10** 的竖图，例如 **700 × 1000 像素**。标题和主体尽量留在画面中间，以免边缘被裁切。
3. 可以用相同文件名覆盖旧封面，也可以保存为新文件，再把 `cover` 改成新的完整文件名，包含扩展名。例如 `'cyberpunk-2077-new.webp'`。如果换的是默认封面，同时更新 `defaultGameCover`。
4. 保存后刷新 [游戏经历区](http://localhost:4321/zh/#game-journey)。如果浏览器还显示旧图，按 **Ctrl + F5** 强制刷新。

### 增删游戏与编辑单款资料

在 [home.ts](src/data/home.ts) 的 `games` 数组里，每个 `{ ... },` 是一款游戏。要添加游戏，复制一整条并替换内容。要删除，移除对应的整条记录。数组顺序就是轮播顺序，底部圆点数量会自动更新。

```ts
{
  title: 'My game',
  cover: 'my-game.webp',
  genre: 'Adventure',
  year: 2024,
  platform: 'PC',
  note: 'Add your design notes here.',
  playtime: '20 hours',
  achievements: '12/20',
  status: 'Completed',
  zh: {
    title: '游戏的中文名称',
    genre: '冒险',
    note: '填写你对这款游戏的设计观察。',
    playtime: '20 小时',
    status: '已通关',
  },
},
```

这个示例使用 `public/images/home/my-game.webp`。英文资料写在条目外层，中文使用 `zh` 中的字段。中文缺少的字段沿用外层值。两种语言共用 `cover` 和 `year`。时长、成就和状态可省略，省略时显示 `—`。`defaultGameCover` 指定打开首页时默认选中的封面，填写对应的 `cover` 值。默认游戏被移除时会选中第一款。只剩一款时仍会显示封面和资料，清空列表时会隐藏整个区域。

### 修改首页项目卡片的箭头链接

在 [home.ts](src/data/home.ts) 的 `projects` 数组里找到项目，设置 `linkHref`。Origin Story 当前的配置是：

```ts
id: 'origin-story',
linkHref: 'https://radastorm2.itch.io/origin-story',
```

- 站内链接填写路径，例如 `/projects#origin-story`。井号后的值对应全部项目页上项目条目的 `id`，会直接定位到该条目。更改 `id` 时也要更新对应的链接。
- 站外链接填写完整的 `https://` 地址，点击会在新标签打开。设置 `linkHref` 会优先使用这个地址。省略时，已有 `youtube` 的项目会用 YouTube 链接。
- `linkHref` 控制首页标题旁的箭头。卡片内视频仍由 `video` 或 `youtube` 字段指定。

### 本地预览与检查

在项目文件夹的终端运行 `npm run dev -- --background`，打开 [本地首页](http://localhost:4321/)。保存后如果页面没有自动更新，刷新浏览器。改完可以运行 `npm run build` 检查构建，结束预览时运行 `npm run astro -- dev stop`。
