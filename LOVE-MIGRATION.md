# 恋爱影集 /love

以独立布局接入现有 Astro 博客。首页 Website List 中的 Love Stories 与主导航 Love 均指向 `/love`，站内入口在当前标签页打开。原站未修改，也未做域名重定向。

## 内容与来源

从公开旧站 https://lovehyf.solejay.cn/ 迁入：

- `little.php`：5 篇文章，保留正文、作者、日期和原始 ID。`src/data/love/articles.json` 中 `html` 仅为迁移后的文章正文，不是旧站整页；移除脚本和样式。正文 2 张插图保存在 `public/love/illustrations/`。
- `loveImg.php`：60 张照片、原始日期、原始说明。1600px 展示版及 640px 缩略图存于 `public/love/photos/`，均为 WebP；原图 URL 保留在 `photos.json` 的 `source`，旧站原图未删除。展示版去除 EXIF 元数据，缩略图懒加载，点击可看大图。
- `list.php`：26 条清单及原完成状态（23 完成、3 未完成）。即使求婚故事已经发表，也不推断、改写旧清单。用户可自行更新。
- `leaving.php`：2 条历史留言，保留署名和正文，不导入 QQ、头像、位置或 IP。旧站只提供相对时间，因此不猜留言日期。
- `about.php` 是 LikeGirl 自带的 Ki&Yi 模板介绍，并非用户的故事，未作为个人资料迁入。
- 首页起始日期 2023-12-02 来自旧站首页计时器，不新增婚礼安排或其他个人记忆内容。

`source` 字段用于追溯，不是运行时依赖。页面不调用旧站 PHP / MySQL、不引用旧模板 JS / CSS，无新增评论、登录或上传后端。文学影集采用暖白、墨绿、酒红，系统宋体/衬线字，无额外网络字体依赖。

## 维护

- 文章：更新 `src/data/love/articles.json`（原文 HTML，需保持可信且无脚本）。新文章添加唯一 `id`，列表顺序即展示顺序；不要覆盖旧 ID。
- 相册：照片放入 `public/love/photos/`，在 `photos.json` 增加条目，填写 `src` / `thumbnail` / `caption` / `date`；每年自动分组。
- 清单：修改 `wishes.json` 中的 `text` 与 `done`。
- 历史祝福：`messages.json`。
- 首页精选：`src/pages/love/index.astro`。

```sh
npm ci
npm run build
node scripts/check-love.mjs
npm run preview -- --host 127.0.0.1
```

完整构建仍走现有博客部署流程；未修改 Cloudflare 配置或 VPS Nginx。`astro.config.ts` 的 site 修正为实际主域名 https://solejay.cn（原先错误指向 rojoey.github.io）。

## 索引与隐私边界

恋爱栏目使用 `noindex, follow`，且 `data-pagefind-ignore` 避免进入主博客全站搜索；未加入主博客文章集合 / RSS。主博客入口仍然可见。这些设置不是权限控制：仓库和页面均公开，不能存放私密正文或照片。未来如需私密内容，应另行设计访问控制。

## 尚未改变

旧站继续保留、旧链接仍可使用。切换 lovehyf 域名、重定向 `page.php?id=...`、停用 PHP / MySQL 应在新版本验收后单独执行，不属于本次操作。不可直接停掉共享数据库或 PHP 容器。

## 本次验证

- `npm run build`：通过；Astro check 0 errors / 0 warnings。
- `node scripts/check-love.mjs`：通过，检查迁移数量、静态路由、照片文件、日期、清单状态、站内入口。
- 5 篇正文与公开源页面逐一比对，除空白布局外文字一致。
- Playwright Chromium 在 1440px、390px、320px 宽度验证首页、文章列表、两篇正文、相册、清单、祝福，未检测到横向溢出或资源损坏；验证 60 张照片、灯箱打开与 Esc 关闭、主博客入口，无页面 JS 错误。
- 实际本地浏览器截图（非 AI 效果图）：`/love/previews/home-desktop.webp`、`/love/previews/home-mobile.webp`。
