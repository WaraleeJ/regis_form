import React, { useEffect, useState } from "react";
import { Select, Button, Form, Input, DatePicker, Space } from "antd";
import moment from "moment"; 

function RegisForm() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    // send data to db
    console.log("Received values of form:", values);
    // set date of birth from "2025-11-11T17:00:00.000Z" to "11/11/2025"
    const newData = {
      ...values,
      dof: moment(values.dof)
        .utc() // ใช้เวลาแบบ UTC ไม่แปลง
        .format("DD/MM/YYYY"),
    };
    // onReset();
    console.log(newData);
  };

  const onReset = () => {
    form.resetFields();
  };

  return (
    <div className="ml-80 relative bg-red-500">
      <Form
        form={form}
        layout="vertical"
        className=" flex flex-col "
        onFinish={onFinish}
        wrapperCol={{ span: 30 }}
      >
        {/* personal info */}
        <div className="flex flex-col">
          <h1 className="text-xl">Personal information</h1>
          <div className="flex justify-between">
            {/* name */}
            <Form.Item
              style={{ marginBottom: "10px" }}
              className="w-32"
              name="title"
              label="title"
              rules={[{ required: true, message: "Please select title!" }]}
            >
              <Select
                placeholder="Select title"
                options={[
                  { label: "Mr", value: "Mr" },
                  { label: "Miss", value: "Miss" },
                  { label: "Mrs", value: "Mrs" },
                ]}
              />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: "10px" }}
              name="first_name"
              label="First name"
              rules={[{ required: true, message: "Please input first name!" }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: "10px" }}
              name="last_name"
              label="Last name"
              rules={[{ required: true, message: "Please input last name!" }]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="flex gap-10 justify-between">
            {/* 2nd line */}
            <Form.Item
              style={{ marginBottom: "10px" }}
              name="nickname"
              label="Nickname"
              rules={[{ required: true, message: "Please input nickname!" }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: "10px" }}
              name="dof"
              label="Date of birth"
              rules={[
                { required: true, message: "Please select date of birth!" },
              ]}
            >
              <DatePicker />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: "10px" }}
              name="tel"
              label="Tel"
              rules={[
                { required: true, message: "Please input telephone number!" },
              ]}
            >
              <Input />
            </Form.Item>
          </div>
          <Form.Item
            style={{ marginBottom: "15px" }}
            name="curr_add"
            label="Current address"
            rules={[
              { required: true, message: "Please input current address!" },
            ]}
          >
            <Input />
          </Form.Item>
        </div>
        {/* emer contact */}
        <div className="flex flex-col">
          <h1 className="text-xl">Emergency contact</h1>
          <div className="flex gap-10">
            <Form.Item
              style={{ marginBottom: "15px" }}
              name="emer_tel"
              label="Tel"
              rules={[
                {
                  required: true,
                  message: "Please input emergency telephone number!",
                },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: "15px" }}
              name="relationship"
              label="Relationship"
              rules={[
                { required: true, message: "Please input relationship!" },
              ]}
            >
              <Input />
            </Form.Item>
          </div>
        </div>
        {/* emp info */}
        <div className="flex flex-col">
          <h1 className="text-xl">Employee information</h1>
          <div className="flex gap-10">
            <Form.Item
              style={{ marginBottom: "15px" }}
              name="emp_no"
              label="Employee No."
              rules={[
                {
                  required: true,
                  message: "Please input Employee No.!",
                },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: "15px" }}
              name="division"
              label="Division"
              rules={[{ required: true, message: "Please input division!" }]}
            >
              <Input />
            </Form.Item>
          </div>
        </div>
        {/* submit btt */}
        <div className="absolute right-0 -bottom-10">
          <Form.Item style={{ marginBottom: "0px" }}>
            <Button htmlType="submit" className="text-xl">
              Submit
            </Button>
          </Form.Item>
        </div>
      </Form>
    </div>
  );
}

export default RegisForm;
