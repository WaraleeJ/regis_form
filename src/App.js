import { ConfigProvider } from "antd";

import Header from "./components/Header";
import Navbar from "./components/Navbar";

function App() {
  return (
    <ConfigProvider
      theme={{token: {fontFamily: "Inria Serif"}}}>
        {/* <div className="grid grid-rows- bg-green-100"> */}
          {/* <div className="row-span-1"> */}
            <Header header_name="Employee information" />
          {/* </div> */}
          <Navbar />
        {/* </div> */}
    </ConfigProvider>
  );
}

export default App;
