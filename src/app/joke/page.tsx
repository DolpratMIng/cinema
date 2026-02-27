import React from "react";

function page() {
  return (
    <div className="bg-joke bg-cover bg-center min-h-screen flex flex-col items-center">
      <div className="text-4xl text-white font-bold p-5 mb-3">
        Welcome to the Quote of Jokes
      </div>
      <div className="p-10 grid gap-y-10 gap-x-10 grid-cols-3 place-items-center text-white text-xl border border-gray-400 backdrop-blur bg-[rgba(0,0,0,0.3)] rounded-lg">
        <a
          href="/joke/joke1"
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            Joke1
          </div>
          <div className="h-[70%] flex items-center justify-center text-center">
            Quote of Joke
          </div>
        </a>
        <a
          href="joke/joke2"
          className="w-64 h-64 border border-red-300 flex flex-col items-center justify-center rounded-lg"
        >
          <div className="h-[30%] flex items-center border-b border-red-300 w-full justify-center">
            Joke2
          </div>
          <div className="h-[70%] w-full flex items-center justify-center text-center">
            Quote of Joke
          </div>
        </a>
        {/* Example for /thamma reload */}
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
