"use client";
import React from "react";
import { CodeBlock } from "@/components/ui/code-block";

function page() {
  const code = `"use client";
import React, { useState, useEffect, useRef } from "react";

function page() {
  const [name, setName] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });
  return (
    <div className="tutorial">
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <div className="text-white">My name is {name}</div>
      <div className="text-white">I rendered {renderCount.current} times</div>
    </div>
  );
}

export default page;`;
  return (
    <div className="min-h-screen bg-background flex justify-center">
      <div className="w-[65%]">
        <div className="ml-10">
          <h1 className="text-4xl text-black font-bold p-2">
            React <span className="text-white">useRef</span> Hook
          </h1>
          <div className="text-xl/[50px] font-bold">
            <section>
              The <span className="text-white">useRef</span> Hook allows the
              persisting values between renders.
              <br />
              various uses:
              <ul className="list-disc list-inside">
                <li>
                  store a mutable value that does not cause a re-render when
                  updated
                </li>
                <li>access a DOM element directly</li>
              </ul>
            </section>
            <section>
              <h2 className="text-3xl text-black font-bold p-2">
                Does Not Cause Re-renders
              </h2>
              <p>
                useRef can be use to avoid the infinite loop of using useState
                from counting the number of renders.
              </p>
              <div className="h-[670px] w-[900px] bg-gray-400 flex flex-col">
                <div className="ml-6 mt-5 mb-[-30px]">
                  <h3 className="text-black font-bold p-2 text-3xl">
                    Example 1:
                  </h3>
                  <p className="">
                    Use <span className="text-white font-bold">useRef</span> to
                    track application renders:
                  </p>
                </div>

                <div className="flex items-center justify-center">
                  <CodeBlock
                    language="jsx"
                    filename="DummyComponent.jsx"
                    highlightLines={[9, 13, 14, 18]}
                    code={code}
                  />
                </div>
              </div>
            </section>
            <section className="mt-5">
              <h2 className="text-3xl text-black font-bold p-2">
                Tracking State Changes
              </h2>
              <p>useRef can be use to keep track of previous state values.</p>
              <div className="h-[670px] w-[900px] bg-gray-400 flex flex-col">
                <div className="ml-6 mt-5 mb-[-30px]">
                  <h3 className="text-black font-bold p-2 text-3xl">
                    Example 2:
                  </h3>
                  <p className="">
                    Use <span className="text-white font-bold">useRef</span> to
                    keep track of previous state values:
                  </p>
                </div>

                <div className="flex items-center justify-center">
                  <CodeBlock
                    language="jsx"
                    filename="DummyComponent.jsx"
                    highlightLines={[9, 13, 14, 18]}
                    code={code}
                  />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
