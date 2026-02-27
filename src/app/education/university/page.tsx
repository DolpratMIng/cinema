import React from "react";

function page() {
  return (
    <div className="bg-university min-h-screen bg-cover bg-center flex flex-col items-center">
      <div className="text-orange-500 text-center text-4xl font-extrabold underline p-10">
        Welcome to University category
      </div>

      <div
        className="w-[60%] border-4 border-violet-500 min-h-screen rounded-lg backdrop-blur bg-[rgba(0,0,0,0.8) p-10
            grid grid-cols-3 gap-x-10 mb-4"
      >
        <a
          href="/education/university/university1"
          className="border-2 border-orange-400 w-48 h-60 flex flex-col rounded-lg font-bold"
        >
          <div className="border-b-2 border-orange-400 text-center p-4 text-3xl text-orange-500">
            AIT
          </div>
          <div className="text-center text-lg text-orange-500 p-4">
            AIT is an international organization for higher education
          </div>
        </a>
        <a
          href=""
          className="border-2 border-orange-400 w-48 h-60 flex flex-col rounded-lg font-bold"
        >
          <div className="border-b-2 border-orange-400 text-center p-4 text-3xl text-orange-500">
            Blank
          </div>
          <div className="text-center text-lg text-orange-500 p-4">
            Coming Soon
          </div>
        </a>
        <a
          href=""
          className="border-2 border-orange-400 w-48 h-60 flex flex-col rounded-lg font-bold"
        >
          <div className="border-b-2 border-orange-400 text-center p-4 text-3xl text-orange-500">
            Blank
          </div>
          <div className="text-center text-lg text-orange-500 p-4">
            Coming Soon
          </div>
        </a>
        <a
          href=""
          className="border-2 border-orange-400 w-48 h-60 flex flex-col rounded-lg font-bold"
        >
          <div className="border-b-2 border-orange-400 text-center p-4 text-3xl text-orange-500">
            Blank
          </div>
          <div className="text-center text-lg text-orange-500 p-4">
            Coming Soon
          </div>
        </a>
      </div>
    </div>
  );
}

export default page;
