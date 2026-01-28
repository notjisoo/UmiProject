// 运行时配置文件
// 用于配置请求、布局、全局状态等

import { message } from "antd";
import type { RequestConfig } from "@umijs/max";

// ==================== 请求配置（类似 axios 二次封装）====================
export const request: RequestConfig = {
  // 使用代理后，不需要配置 baseURL
  // baseURL: "http://localhost:3000",

  // 超时时间
  timeout: 10000,

  // 请求拦截器（类似 axios.interceptors.request）
  requestInterceptors: [
    (config: any) => {
      // 在发送请求之前做些什么
      // 例如：添加 token
      const token = localStorage.getItem("token");
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        };
      }
      console.log("请求拦截:", config.url);
      return config;
    },
  ],

  // 响应拦截器（类似 axios.interceptors.response）
  responseInterceptors: [
    (response: any) => {
      // 对响应数据做些什么
      const { data } = response;

      // 假设后端返回格式: { code: 0, data: {...}, message: 'xxx' }
      if (data?.code !== 0 && data?.code !== 200 && data?.success !== true) {
        // 业务错误
        message.error(data?.message || "请求失败");
      }

      return response;
    },
  ],

  // 错误处理
  errorConfig: {
    // 错误抛出
    errorThrower: (res: any) => {
      const { success, data, code, message: msg } = res as any;
      if (!success) {
        const error: any = new Error(msg);
        error.name = "BizError";
        error.info = { code, message: msg, data };
        throw error;
      }
    },
    // 错误接收及处理
    errorHandler: (error: any, opts: any) => {
      if (opts?.skipErrorHandler) throw error;

      // 处理网络错误
      if (error.name === "AxiosError") {
        if (error.response?.status === 401) {
          message.error("登录已过期，请重新登录");
          // 可以跳转到登录页
          // history.push('/login');
        } else if (error.response?.status === 403) {
          message.error("没有权限访问");
        } else if (error.response?.status === 404) {
          message.error("请求的资源不存在");
        } else if (error.response?.status === 500) {
          message.error("服务器错误");
        } else {
          message.error("网络错误，请稍后重试");
        }
      }

      // 处理业务错误
      if (error.name === "BizError") {
        message.error(error.message);
      }
    },
  },
};

// ==================== 全局初始状态 ====================
// 这里可以获取用户信息等
export async function getInitialState() {
  // 可以在这里请求用户信息
  // const userInfo = await fetchUserInfo();
  return {
    name: "Admin",
    // currentUser: userInfo,
  };
}

// ==================== 布局配置 ====================
export const layout = () => {
  return {
    logo: "https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg",
    menu: {
      locale: false, // 关闭国际化
    },
    // 自定义右上角用户信息
    rightRender: () => {
      return <div style={{ padding: "0 12px" }}>Admin</div>;
    },
  };
};
