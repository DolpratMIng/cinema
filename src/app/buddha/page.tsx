import React from "react";

function page() {
  return (
    <div className="bg-budbackground bg-cover bg-center min-h-screen h-screen flex flex-col items-center">
      <div className="h-[30%] flex justify-center text-red-400 text-3xl font-bold pt-3">
        Welcome to My Buddhism Topic
      </div>
      <div className="w-[80%] h-3/6 grid grid-cols-3 place-items-center text-white text-xl border border-gray-400 backdrop-blur bg-[rgba(0,0,0,0.3)]">
        <a
          href="/buddha/thamma"
          className="w-[80%] h-[60%] border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            ธรรมะ
          </div>
          <div className="h-[70%] flex items-center justify-center text-center">
            คำสอนของพระพุทธเจ้าเพื่อจะหลุดพ้นจากความทุกข์
          </div>
        </a>
        <a
          href=""
          className="w-[80%] h-[60%] border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            ประวัติ
          </div>
          <div className="h-[70%] flex items-center justify-center text-center">
            ประวัคิบุคคลสำคัญในพระพุทธศาสนา
          </div>
        </a>
        <a
          href="/buddha/places"
          className="w-[80%] h-[60%] border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            สถานที่
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            สภานที่สำคัญในพระพุทธศาสนา
          </div>
        </a>
      </div>
    </div>
  );
}

export default page;
