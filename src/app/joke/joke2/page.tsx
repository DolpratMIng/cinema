import React from "react";

function page() {
  return (
    <div className="bg-joke1 bg-cover bg-center  w-full flex flex-col items-center">
      <div className="text-center text-black text-4xl p-5 font-bold mb-5">
        Joke 2
      </div>

      <div className="border border-white w-[70%] h-96 backdrop-blur bg-[rgba(0,0,0,0.6)] p-5 flex flex-col min-h-screen">
        <div className="text-black font-bold text-lg p-5 border border-white w-96 rounded-xl bg-white h-[80px]">
          <p>Hello bro, you good at math</p>
          <p>right?</p>
        </div>

        <div className="text-white font-bold text-xl p-5 border border-green-500 w-64 rounded-xl bg-green-500 ml-auto text-center h-[80px]">
          <p>Hi, Yes I&apos;m!</p>
        </div>

        <div className="text-black font-bold  p-5 border border-white w-96 rounded-xl bg-white text-xl h-[120px]">
          <p>good, if I cut a cake into 3 pieces,</p>
          <p>each piece will be 0.333 of the main</p>
          <p>piece, right?</p>
        </div>

        <div className="text-white font-bold p-5 border border-green-500 w-64 rounded-xl bg-green-500 ml-auto text-center text-xl h-[80px]">
          <p>correct</p>
        </div>

        <div className="text-black font-bold p-5 border border-white w-96 rounded-xl bg-white text-xl h-[80px]">
          <p>Ok if we multiply 3 by 0.333</p>
          <p>we get 0.999</p>
        </div>

        <div className="text-black font-bold p-5 border border-white w-96 rounded-xl bg-white text-xl h-[80px] mt-2">
          <p>so what happened to</p>
          <p>0.001?</p>
        </div>

        <div className="text-white font-bold p-5 border border-green-500 w-64 rounded-xl bg-green-500 ml-auto text-center text-xl h-[80px]">
          <p>you will find it on the knife</p>
        </div>

        <div className="text-black font-bold p-5 border border-white w-96 rounded-xl bg-white text-xl h-[80px]">
          <p>ohhh... thanks</p>
        </div>
      </div>
    </div>
  );
}

export default page;
