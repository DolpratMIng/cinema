import React from "react";

function page() {
  return (
    <div className="bg-education min-h-screen bg-cover bg-center flex flex-col items-center">
      <div className="text-center text-white p-10 flex flex-col justify-center h-1/5">
        <p className="text-4xl font-extrabold text-green-500 drop-shadow-xl shadow-xl underline">
          {" "}
          Welcome to Education Topic
        </p>
      </div>

      <div
        className="w-[60%] border-4 border-violet-500 min-h-screen backdrop-blur rounded-lg bg-[rgba(0,0,0,0.5)] p-10
            grid grid-cols-3 gap-x-10"
      >
        <a
          href="/education/university"
          className="border-2 border-orange-400 w-48 h-60 flex flex-col rounded-lg font-bold"
        >
          <div className="border-b-2 border-orange-400 text-center p-4 text-3xl text-orange-500">
            University
          </div>
          <div className="text-center text-lg text-orange-500 p-4">
            University is the institution that provides higher education.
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

      <footer className="bg-blue-700 w-full min-h-screen">
        <div className="flex flex-col gap-y-10 w-1/2 pl-60 pt-40">
          <div className="text-orange-400 font-bold text-6xl">Education</div>
          <div className="text-orange-400 font-bold text-base">
            Education is the distribution of knowledges and skills in several
            forms. Moreover, education also divided into many layer of levels
            such as nursery, high school, university, and etc. Education is very
            significant as today world is driving with technology and subjects
            that required various skills to execute.
          </div>
          <a
            href="https://en.wikipedia.org/wiki/Education"
            className="text-orange-400 font-bold text-xl border-2 border-white p-4 w-1/4 text-center bg-blue-800"
          >
            Click here
          </a>
        </div>
      </footer>
    </div>
  );
}

export default page;
