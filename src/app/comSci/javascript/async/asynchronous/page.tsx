"use client";
import React, { useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";
import Button from "@/components/ui/buttonmenu";

function page() {
  document.title = "Asynchronous";
  const code1 = `setTimeout(myFunction, 3000);

function myFunction() {
  document.getElementById("demo").innerHTML = "I love You !!";
}`;

  const code2 = `setTimeout(function() { myFunction("I love You !!!"); }, 3000);

function myFunction(value) {
  document.getElementById("demo").innerHTML = value;
}`;

  const code3 = `setInterval(myFunction, 1000);

function myFunction() {
  let d = new Date();
  document.getElementById("demo").innerHTML=
  d.getHours() + ":" +
  d.getMinutes() + ":" +
  d.getSeconds();
}`;

  useEffect(() => {
    document.title = "Asynchronous";
  }, []);

  return (
    <div className="bg-background min-h-screen flex justify-center">
      <div className="w-[65%] ml-20 p-5">
        <h1 className=" text-black font-bold text-3xl mb-2">
          JavaScript<span className="text-white"> Asynchronous</span>
        </h1>
        <section className="text-xl/[50px] text-black font-bold mb-10">
          <p>
            Function running in parallel with other functions are called{" "}
            <span className="text-white">asynchronous</span>
          </p>
          <p>A good example is JavaScript {"setTimeout()"}.</p>
        </section>

        <section className="w-full space-4">
          <h2 className="text-2xl text-black font-bold">Example 1:</h2>
          <div className="mb-6">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={code1}
            />
          </div>
          <Button
            className="px-6"
            href="/comSci/javascript/async/asynchronous/asynchronous1"
            label=" Click to Viewing"
            target="/blank"
          />
        </section>

        <section className="w-full space-4 mt-12">
          <h2 className="text-2xl text-black font-bold">Example 2:</h2>
          <div className="mb-6">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={code2}
            />
          </div>
          <Button
            className="px-6"
            href="/comSci/javascript/async/asynchronous/asynchronous2"
            label=" Click to Viewing"
            target="/blank"
          />
        </section>

        <section className="w-full space-4 mt-12">
          <h2 className="text-2xl text-black font-bold">Example 3:</h2>
          <div className="mb-6">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={code3}
            />
          </div>
          <Button
            className="px-6"
            href="/comSci/javascript/async/asynchronous/asynchronous3"
            label=" Click to Viewing"
            target="/blank"
          />
        </section>
      </div>
    </div>
  );
}

export default page;
