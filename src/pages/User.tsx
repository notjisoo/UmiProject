import { ProTable } from "@ant-design/pro-components";
import type { ProColumns, ActionType } from "@ant-design/pro-components";
import { Button, message, Popconfirm, Space } from "antd";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import { useRef } from "react";
import { getUserList, deleteUser } from "@/services/user";

// 定义用户类型
interface User {
  id: number;
  nickname: string;
  password: string;
  usesrname: string;
}

const UserPage = () => {
  // 表格操作引用，用于刷新等
  const actionRef = useRef<ActionType>();

  // 删除用户
  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      message.success("删除成功");
      actionRef.current?.reload(); // 刷新表格
    } catch (error) {
      message.error("删除失败");
    }
  };

  // 表格列配置
  const columns: ProColumns<User>[] = [
    {
      title: "ID",
      dataIndex: "id",
      width: 80,
      hideInSearch: true, // 不在搜索栏显示
    },
    {
      title: "姓名",
      dataIndex: "nickname",
      valueType: "text",
    },
    {
      title: "密码",
      dataIndex: "password",
      valueType: "text",
      hideInSearch: true,
    },
    {
      title: "用户名",
      dataIndex: "username",
      valueType: "text",
      hideInSearch: true,
    },
    {
      title: "操作",
      valueType: "option",
      width: 150,
      render: (_, record: any) => (
        <Space>
          <a onClick={() => message.info(`编辑用户: ${record.nickname}`)}>
            编辑
          </a>
          <Popconfirm
            title="确定删除吗？"
            onConfirm={() => handleDelete(record.id)}
          >
            <a style={{ color: "red" }}>删除</a>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <ProTable<User>
      columns={columns}
      actionRef={actionRef}
      scroll={{
        x: "max-content",
        y: "calc(100vh - 330px)", // 减去 Header + 工具栏 + 分页器高度
      }}
      virtual
      rowKey="id"
      headerTitle="用户管理"
      // 请求数据
      request={async (params: any) => {
        const res = await getUserList({
          page: params.current,
          pageSize: params.pageSize,
          mode: "cursor",
        });
        return {
          data: res.data || [],
          success: true,
          total: res.total || 0,
        };
      }}
      // 分页配置
      pagination={{
        defaultPageSize: 100,
        showSizeChanger: true,
      }}
      // 搜索配置
      search={{
        labelWidth: "auto",
        defaultCollapsed: false,
      }}
      // 工具栏
      toolBarRender={() => [
        <Button
          key="add"
          type="primary"
          icon={<PlusOutlined style={{ marginRight: "5px" }} />}
          onClick={() => message.info("新建用户")}
        >
          新建用户
        </Button>,
        <Button
          key="refresh"
          icon={<ReloadOutlined style={{ marginRight: "5px" }} />}
          onClick={() => actionRef.current?.reload()}
        >
          刷新
        </Button>,
      ]}
    />
  );
};

export default UserPage;
