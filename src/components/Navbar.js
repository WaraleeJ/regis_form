import React from 'react'
// import { Route, Routes } from 'react-router-dom'
import EmpInfo from '../pages/EmpInfo'
import RegisForm from '../pages/RegisForm';
import EmpEdit from '../pages/EmpEdit';
import { Menu } from "antd";
import { Routes, Route, Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="relative h-[85vh] mt-5 flex">
      <Menu
        defaultSelectedKeys={["emp"]}
        className="w-60 ml-5 mb-5 bg-[#F2F2F2] rounded-2xl absolute inset-y-0 left-0"
        style={{ borderInlineEnd: "none" }}
      >
        <Menu.Item key="emp">
          <Link to="/">Employee information</Link>
        </Menu.Item>

        <Menu.Item key="register">
          <Link to="/registration">Registration form</Link>
        </Menu.Item>
      </Menu>

      {/* เนื้อหาหน้า */}
      <div>
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <EmpInfo />
              </div>
            }
          />
          <Route
            path="/registration"
            element={
              <div>
                <RegisForm />
              </div>
            }
          />
          <Route
            path="/emp_edit"
            element={
              <div>
                <EmpEdit />
              </div>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default Navbar

