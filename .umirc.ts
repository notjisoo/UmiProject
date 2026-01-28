import { defineConfig } from "@umijs/max";

export default defineConfig({
  // Umi的核心功能
  model: {},
  initialState: {}, // Umi的全局状态管理
  request: {}, // Umi的请求管理
  layout: {
    title: "我的后台",
  },
  npmClient: "pnpm",

  // 代理配置，解决跨域问题
  proxy: {
    "/api": {
      target: "http://localhost:3000", // 👈 改成你的后端服务器地址
      changeOrigin: true,
      // 如果后端接口不带 /api 前缀，可以用 pathRewrite 去掉
      // pathRewrite: { '^/api': '' },
    },
  },
  routes: [
    {
      path: "/",
      name: "首页",
      icon: "HomeOutlined",
      component: "@/pages/index",
    },
    {
      path: "/docs",
      name: "文档",
      icon: "FileOutlined",
      component: "@/pages/docs",
    },
    {
      path: "/user",
      name: "用户",
      icon: "UserOutlined",
      component: "@/pages/User",
    },
    {
      path: "/settings",
      name: "设置",
      icon: "SettingOutlined",
      routes: [
        {
          path: "/settings/basic",
          name: "基础设置",
          component: "@/pages/settings/basic",
        },
        {
          path: "/settings/security",
          name: "安全设置",
          component: "@/pages/settings/security",
        },
      ],
    },
    {
      path: "/product",
      name: "产品",
      icon: "AppstoreOutlined",
      routes: [
        {
          path: "/product/basic",
          name: "商品管理",
          component: "@/pages/product/basic",
        },
      ],
    },
  ],
});
