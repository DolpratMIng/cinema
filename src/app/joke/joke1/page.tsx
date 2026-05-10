import React from "react";

function page() {
  return (
    <div className="bg-joke1 bg-cover bg-center min-h-screen w-full flex flex-col items-center">
      <div className="text-center text-black text-4xl p-5 font-bold mb-5">
        Joke 1
      </div>

      <div className="border border-white w-1/2 h-96 backdrop-blur bg-[rgba(0,0,0,0.6)]">
        <div className="text-white text-2xl p-5">
          <p>When I was 6.</p>
          <p>My sister was half my age.</p>
          <p>Now I am 70.</p>
          <p>How old&apos;s my sister.</p>
        </div>

        <div className="text-white text-2xl p-5">
          <p>--------------------</p>
          <p>Facebook&apos;s comment answer: 35 is the answer.</p>
          <p>Let&apos;s have hard one next time.</p>
          <p>Half is half. Go back to school.</p>
        </div>
      </div>
    </div>
  );
}

export default page;
