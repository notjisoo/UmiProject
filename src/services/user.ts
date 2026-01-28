// API 服务：用户相关接口
import { request } from "@umijs/max";

// 定义接口返回类型
interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
  success: boolean;
  total: number;
}

interface User {
  id: number;
  nickname: string;
  password: string;
  usesrname: string;
}

// ==================== 用户相关 API ====================

/** 获取用户列表 */
export async function getUserList(params?: {
  page?: number;
  pageSize?: number;
  name?: string;
  mode?: string;
}) {
  return request<ApiResponse<User[]>>("/api/users", {
    method: "GET",
    params,
  });
}

/** 获取单个用户 */
export async function getUserById(id: number) {
  return request<ApiResponse<User>>(`/api/users/${id}`, {
    method: "GET",
  });
}

/** 创建用户 */
export async function createUser(data: Omit<User, "id">) {
  return request<ApiResponse<User>>("/api/users", {
    method: "POST",
    data,
  });
}

/** 更新用户 */
export async function updateUser(id: number, data: Partial<User>) {
  return request<ApiResponse<User>>(`/api/users/${id}`, {
    method: "PUT",
    data,
  });
}

/** 删除用户 */
export async function deleteUser(id: number) {
  return request<ApiResponse<null>>(`/api/users/${id}`, {
    method: "DELETE",
  });
}

// ==================== 登录相关 API ====================

/** 登录 */
export async function login(data: { username: string; password: string }) {
  return request<ApiResponse<{ token: string; user: User }>>("/api/login", {
    method: "POST",
    data,
  });
}

/** 获取当前用户信息 */
export async function getCurrentUser() {
  return request<ApiResponse<User>>("/api/currentUser", {
    method: "GET",
  });
}

/** 退出登录 */
export async function logout() {
  return request<ApiResponse<null>>("/api/logout", {
    method: "POST",
  });
}
