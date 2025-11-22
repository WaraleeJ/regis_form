import React from 'react'

function Header(header_name) {
  return (
    <div className="w-full h-20 bg-[#F3F7FF] flex items-center justify-center">
      <h1 className="text-[48px]">{header_name.header_name}</h1>
    </div>
  );
}

export default Header
