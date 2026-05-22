import React from 'react'
import { Card, Form, Input, Button, Upload, Typography, Space, message } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

export default function DeviceIntroEdit() {
  const [form] = Form.useForm()
  const onFinish = (values) => { message.success('设备介绍保存成功') }

  return (
    <div>
      <div className="page-header">
        <Typography.Title level={4}>设备介绍维护</Typography.Title>
        <Typography.Text type="secondary">配置内容展示在游客租赁页设备信息区域</Typography.Text>
      </div>
      <Card>
        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ deviceName: '慧眼AR导览眼镜 Jove S1', feature: '• AR导览：通过眼镜实时识别展品，叠加3D动画讲解\n• 语音讲解：高保真定向音频，不干扰他人参观\n• 手势操控：隔空手势翻页、缩放、确认\n• 轻量化设计：仅重 82g，长时间佩戴不疲劳', usage: '1. 将眼镜佩戴好，调节镜腿至舒适位置\n2. 轻触右侧触控区唤醒设备\n3. 靠近展品自动触发AR内容\n4. 使用手势翻页查看更多信息\n5. 使用完毕后关闭电源归还', spec: '重量: 82g | 续航: 4小时 | 分辨率: 1920×1080 | FOV: 40°' }}>
          <Form.Item name="deviceName" label="设备名称" rules={[{ required: true }]}><Input placeholder="如：慧眼AR导览眼镜 Jove S1" /></Form.Item>
          <Form.Item name="coverImage" label="设备封面图"><Upload listType="picture-card" maxCount={1}><div><PlusOutlined /><div style={{ marginTop: 8 }}>产品主图</div></div></Upload></Form.Item>
          <Form.Item name="images" label="设备图片集"><Upload listType="picture-card" maxCount={5}><div><PlusOutlined /><div style={{ marginTop: 8 }}>添加图片</div></div></Upload></Form.Item>
          <Form.Item name="feature" label="功能介绍"><Input.TextArea rows={5} placeholder="核心功能描述" /></Form.Item>
          <Form.Item name="usage" label="使用说明"><Input.TextArea rows={5} placeholder="佩戴方式、操作指引、注意事项" /></Form.Item>
          <Form.Item name="spec" label="技术参数（选填）"><Input.TextArea rows={3} placeholder="如：重量、续航、分辨率等" /></Form.Item>
          <Form.Item><Button type="primary" htmlType="submit" size="large">保存设备介绍</Button></Form.Item>
        </Form>
      </Card>
    </div>
  )
}
