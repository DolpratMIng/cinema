import React from "react";
import { CodeBlock } from "@/components/ui/code-block";

function page() {
  const code = `"use client";
import React, { useState, useEffect } from "react";

function page() {
  const [windowWidth, setwindowWidth] = useState(window.innerWidth);

  const handleResize = () => {
    setwindowWidth(window.innerWidth);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => {
        window.removeEventListener('resize', handleResize)
    }
  }, []);

  return <div>{windowWidth}</div>;
}

export default page;
    `;

  const code2 = `"use client";
import React, { useState, useEffect } from "react";

function page() {
  const [resourceType, setResourceType] = useState("posts");

  useEffect(() => {
    console.log("resource changed");

    return () => {
      console.log("return from resource changed");
    };
  }, [resourceType]);

  return (
    <div className="tutorial">
      <div>
        <button onClick={() => setResourceType("posts")}>Posts</button>
        <button onClick={() => setResourceType("users")}>Users</button>
        <button onClick={() => setResourceType("comments")}>Comments</button>
      </div>
      <h1>{resourceType}</h1>
    </div>
  );
}

export default page;`;

  return (
    <div className="min-h-screen bg-background flex">
      <div className="min-h-screen w-[20%] border border-bg-white text-black text-center text-3xl font-bold">
        Sidebar Menu
      </div>
      <div className="min-h-screen w-[65%] border-y border-bg-white text-black font-bold mx-[40px]">
        <div className="md-[32px] text-4xl">
          React <span className="text-white">useEffect</span> Hooks
        </div>
        <div className="text-xl/[50px] my-5">
          <p>
            The <span className="text-white">useEffect</span> Hook enables the
            side effects in the components.
          </p>
          <p>
            Some examples of side effects: fetching data, directly updating the
            DOM, and timers.
          </p>
          <p>
            useEffect accepts two arguments,{" "}
            <code className="text-white">
              {"useEffect(<function>,</dependency>)"}
            </code>
          </p>
          <p>Code Example 1: </p>

          <CodeBlock
            language="jsx"
            filename="DummyComponent.jsx"
            highlightLines={[9, 13, 14, 18]}
            code={code}
          />

          <p>Code Example 2: </p>

          <CodeBlock
            language="jsx"
            filename="DummyComponent.jsx"
            highlightLines={[9, 13, 14, 18]}
            code={code2}
          />
        </div>
      </div>
      <div className="min-h-screen w-[15%] border border-bg-white text-center text-black text-3xl font-bold">
        Advertisement
      </div>
    </div>
  );
}

export default page;
