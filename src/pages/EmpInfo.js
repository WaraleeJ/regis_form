import React, { useEffect, useState } from 'react'
import { Badge, Dropdown, Space, Table } from "antd";
import { Routes, Route, Link } from "react-router-dom";

const columns = [
  { title: "Emp. no", dataIndex: "emp_no", key: "emp_no" },
  { title: "Division", dataIndex: "division", key: "division" },
  { title: "Nickname", dataIndex: "nickname", key: "nickname" },
  { title: "First name", dataIndex: "first_name", key: "first_name" },
  { title: "Last name", dataIndex: "last_name", key: "last_name" },
  { title: "Tel", dataIndex: "tel", key: "tel" },
];

// const expandColumns = [
//   { title: "Date", dataIndex: "date", key: "date" },
//   { title: "Name", dataIndex: "name", key: "name" },
//   {
//     title: "Status",
//     key: "state",
//   },
//   { title: "Upgrade Status", dataIndex: "upgradeNum", key: "upgradeNum" },
//   {
//     title: "Action",
//     key: "operation",
//     render: () => (
//       <Space size="middle">
//         <a>Pause</a>
//         <a>Stop</a>
//       </Space>
//     ),
//   },
// ];


const data = [
  {
    key: "1",
    title: "Miss",
    first_name: "abc",
    last_name: "def",
    nickname: "aaa",
    dof: "12/10/2025",
    address: "New York No. 1 Lake Park",
    tel: "0123456789",
    emer_tel: "0321654987",
    relationship: "Mom",
    emp_no: "TB111",
    division: "NAT",
  },
  {
    key: "2",
    title: "Miss",
    first_name: "abc",
    last_name: "def",
    nickname: "aaa",
    dof: "12/10/2025",
    address: "New York No. 1 Lake Park",
    tel: "0123456789",
    emer_tel: "0321654987",
    relationship: "Mom",
    emp_no: "TB111",
    division: "NAT",
  },
];

const expandedRowRender = (record) => {
  return (
    <div style={{ margin: "16px 0", paddingLeft: "50px" }}>
      <h4>Date of birth: {record.dof}</h4>
      <h1>Emergency contact</h1>
      <p>Tel.: {record.emer_tel}</p>
      <p>Relationship.: {record.relationship}</p>
      <Link to="/regis_edit">Edit</Link>
    </div>
  );
};

function EmpInfo() {
    
  return (
    <div className='w-full'>
      <div className="grid grid-cols-5 ml-80 bg-red-500">
        <Table
          className=''
          columns={columns}
          dataSource={data}
          expandable={{ expandedRowRender }}
        />
    </div>
    </div>
  );
}

export default EmpInfo
