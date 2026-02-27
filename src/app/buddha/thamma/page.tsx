// "use client";

import React from "react";
import Link from "next/link";
// import { useRouter } from "next/navigation";

function page() {
  //   const router = useRouter();

  //   const handleReload = () => {
  //     // router.push("/thamma"); // Navigates to the same route
  //     router.refresh(); // Forces a page refresh
  //   };

  return (
    <div className="bg-budbackground  bg-cover bg-center flex flex-col items-center min-h-screen">
      <div className="h-32 pt-2 flex justify-center text-red-400 text-3xl font-bold">
        Welcome to My Thamma Category
      </div>
      <div className="p-10 grid gap-y-10 gap-x-10 grid-cols-3 place-items-center text-white text-xl border border-gray-400 backdrop-blur bg-[rgba(0,0,0,0.3)]">
        <a
          href="thamma/thamma1"
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            อริยสัจสี่
          </div>
          <div className="h-[70%] flex items-center justify-center text-center">
            คำสอนของพระพุทธเจ้าเพื่อจะหลุดพ้นจากความทุกข์
          </div>
        </a>
        <a
          href="thamma/thamma2"
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            อิทธิบาท 4
          </div>
          <div className="h-[70%] flex items-center justify-center text-center">
            ประวัคิบุคคลสำคัญในพระพุทธศาสนา
          </div>
        </a>
        {/* Example for /thamma reload */}
        <a
          href=""
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg cursor-pointer"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            มรรคมีองค์ 8
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            แนวปฏิบัติที่นำไปสู่นิโรธหรือนำไปถึงความดับทุกข์
          </div>
        </a>
        <a
          href=""
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            Blank
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            Coming soon
          </div>
        </a>
        <a
          href=""
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            Blank
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            Coming soon
          </div>
        </a>
        <a
          href=""
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            Blank
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            Coming soon
          </div>
        </a>
        <a
          href=""
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            Blank
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            Coming soon
          </div>
        </a>
        <a
          href=""
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            Blank
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            Coming soon
          </div>
        </a>
        <a
          href=""
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            Blank
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            Coming soon
          </div>
        </a>
      </div>
    </div>
  );
}

export default page;
