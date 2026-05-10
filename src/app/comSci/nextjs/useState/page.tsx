import React from "react";

function page() {
  return (
    <div className="bg-background min-h-screen flex flex-col items-center">
      <div className="text-center p-5 text-white text-4xl font-bold mb-5">
        useState Hook
      </div>

      <div className="text-center text-white text-2xl font-bold mb-5">
        What is useState?
      </div>

      <div className="w-[50%] p-5 border border-white min-h-screen rounded-lg backdrop-blur bg-[rgba(0,0,0,0.3)] text-xl text-black font-bold">
        <div className="text-center ml-2">
          The React <span className="text-green-500">useState</span> Hook enable
          the track of state in a function component.
        </div>

        <div className="mt-4">
          <div className="text-3xl ml-3 mb-2">
            Import <span className="text-green-500 font-bold">useState</span>
          </div>
          <span className="ml-2">
            At the top of your component,{" "}
            <span className="text-green-500">import</span> the
            <span className="text-green-500">useState</span> Hook.
          </span>

          <div className="flex justify-center mt-3">
            <div className="mt-3 bg-white w-[80%] h-14 border-l-[20px] border-green-500 flex items-center">
              <div className="ml-3">
                <span className="text-blue-500">import</span> {"{useState}"}{" "}
                <span className="text-blue-500">from</span>{" "}
                <span className="text-green-700">&quot;react&quot;</span>;
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10  ml-3">
          <div className="text-3xl">
            Initialize{" "}
            <span className="text-green-500 font-bold">useState</span>
          </div>

          <div className="mt-3 mb-5">
            The state can be Initialize by calling{" "}
            <span className="text-green-500 font-bold">useState</span> in the
            function component.
          </div>

          <div className="mb-5">
            <span className="text-green-500 font-bold">useState</span> accepts
            an initial state and returns two values:
          </div>

          <ul className="list-disc pl-10">
            <li>The current state.</li>
            <li>A function that updates the state.</li>
          </ul>

          <div className="flex justify-center mt-3">
            <div className="mt-3 bg-white w-[80%] h-48 border-l-[20px] border-green-500 flex flex-col justify-center">
              <div className="ml-3 mt-5">
                <span className="text-blue-500">import</span> {"{useState}"}{" "}
                <span className="text-blue-500">from</span>{" "}
                <span className="text-green-700">&quot;react&quot;</span>;
              </div>

              <div className="ml-3 mt-5">
                <code>
                  function page() {"{"} <br />
                  &nbsp;&nbsp;const [color, setColor] = useState(&quot;&quot;); <br />
                  {"}"}
                </code>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10  ml-3">
          <div className="text-3xl">Update State</div>

          <div className="mt-3 mb-5">
            To update the state, state updater function have been called.
          </div>

          <div className="flex justify-center mt-3">
            <div className="mt-3 bg-white w-[80%] h-[420px] border-l-[20px] border-green-500 flex flex-col justify-center">
              <div className="ml-3 mt-5">
                <code>
                  <div>{'"use client";'}</div>
                  <div>{'import { use, useState } from "react";'}</div>
                  <div>{"function Page() {"}</div>
                  <div>{'const [color, setColor] = useState("green");'}</div>
                  <div>{"  return ("}</div>
                  <div>{"<>"}</div>
                  <div>{"      <h1>My favorite color is {color}!</h1>\n"}</div>
                  <div>
                  {
                       '      <button type="button" onClick={() => setColor(&quot;blue&quot;)}>'
                    }
                  </div>
                  <div>{"        Blue\n"}</div>
                  <div>{"      </button>\n"}</div>
                  <div>{"    </>\n"}</div>
                  <div>{"  );\n"}</div>
                  <div>{"}\n"}</div>
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
