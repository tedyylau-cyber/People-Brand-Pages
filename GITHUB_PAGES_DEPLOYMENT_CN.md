# GitHub Pages 部署说明

这个项目已经同时保留两套构建方式：

- `pnpm run build`：现有 Sites / vinext 版本
- `pnpm run build:github`：用于 GitHub Pages 的纯静态版本

GitHub Pages 版本会自动识别仓库名称，因此仓库不需要使用固定名称。

## 推荐方式：GitHub Desktop

1. 解压交付包，得到 `People-Brand-GitHub-Pages` 文件夹。
2. 安装并登录 GitHub Desktop。
3. 选择 **File → Add Local Repository**，定位到这个文件夹。
4. 如果提示该文件夹还不是 Git 仓库，选择 **Create a repository**。
5. Repository name 可填写 `people-brand-showcase`。
6. 提交全部文件，提交说明可填写 `Initial People Brand site`。
7. 点击 **Publish repository**。
8. 如果使用 GitHub 免费账户，需要选择公开仓库才能使用 GitHub Pages。
9. 在 GitHub 网页打开该仓库，进入 **Settings → Pages**。
10. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
11. 打开仓库的 **Actions** 页面，等待 `Deploy People Brand site to GitHub Pages` 显示绿色成功状态。

成功后，网站地址通常是：

`https://你的GitHub用户名.github.io/仓库名称/`

例如：

`https://your-name.github.io/people-brand-showcase/`

## 以后如何更新

在本地项目中完成修改后，通过 GitHub Desktop 提交并推送到 `main`。每次推送都会自动重新构建和发布网站。

## 发布前提醒

- GitHub Pages 网站会公开访问。
- 如果使用公开仓库，源代码、图片、视频和字体也会公开可见和下载。
- 请继续遵循 Be、Marriott Bonvoy 品牌素材和随附字体的使用规范。
- 不要提交 `node_modules`、`dist`、`dist-github` 或其他构建缓存。

## 本地验证

```bash
pnpm install --frozen-lockfile
pnpm run build:github
```

构建结果会出现在 `dist-github` 文件夹中。
