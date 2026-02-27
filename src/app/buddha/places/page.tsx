import React from "react";

function page() {
  return (
    <div className="bg-budbackground  bg-cover bg-center flex flex-col items-center min-h-screen">
      <div className="h-32 pt-2 flex justify-center text-red-400 text-3xl font-bold">
        Welcome to My Place Category
      </div>
      <div className="p-10 grid gap-y-10 gap-x-10 grid-cols-3 place-items-center text-white text-xl border border-gray-400 backdrop-blur bg-[rgba(0,0,0,0.3)]">
        <a
          href="places/place1"
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            สังเวชนียสถานทั้ง 4
          </div>
          <div className="h-[70%] flex items-center justify-center text-center">
            สถานที่สำคัณของพระพุทธเจ้าทั้ง 4 คือ ประสูติ, ตรัสรู้, แสดงปฐมเทศนา,
            และ ดับขันปรินิพพาน
          </div>
        </a>
      </div>
    </div>
  );
}

export default page;
