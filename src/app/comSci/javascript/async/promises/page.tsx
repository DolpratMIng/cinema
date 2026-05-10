"use client";
import React, { useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";
import Button from "@/components/ui/buttonmenu";

function Page() {
  const code1 = `function myDisplayer(some) {
  document.getElementById("demo").innerHTML = some;
}

let myPromise = new Promise(function(myResolve, myReject) {
  let x = 0;

// The producing code (this may take some time)

  if (x == 0) {
    myResolve("OK");
  } else {
    myReject("Error");
  }
});

myPromise.then(
  function(value) {myDisplayer(value);},
  function(error) {myDisplayer(error);}
);`;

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

  const code4 = `function walkDog() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const dogWalked = true;

      if (dogWalked) {
        resolve("You walked the dog");
      } else {
        reject("You DIDN'T walk the dog");
      }
    }, 1500);
  });
}
  
function cleanKitchen(){}

function takeOutTrash(){}

walkDog()
    .then(value => {
      document.getElementById("demo").innerHTML += value + "<br>";
      return cleanKitchen();
    })
    .then(value => {
      document.getElementById("demo").innerHTML += value + "<br>";
      return takeOutTrash();
    })
    .then(value => {
      document.getElementById("demo").innerHTML += value + "<br>";
      document.getElementById("demo").innerHTML += "You finished all the chores!";
    })
    .catch(error => {
      document.getElementById("demo").innerHTML += error;
    });`;

  useEffect(() => {
    document.title = "Promises";
  }, []);

  return (
    <div className="bg-background min-h-screen flex justify-center">
      <div className="w-[65%] ml-20 p-5">
        <h1 className=" text-black font-bold text-3xl mb-2">
          JavaScript<span className="text-white"> Promises</span>
        </h1>
        <section className="text-xl/[50px] text-black font-bold mb-10">
          <p>&quot;Producing code&quot; is code that can take some time.</p>
          <p>&quot;Consuming code&quot; is code that must wait for the result.</p>
          <p>
            A Promise is an Objext that links Producing code and Consuming code.
          </p>
          <h2 className="text-3xl">Promise Object Properties</h2>
          <p>A javaScript Promise object can be:</p>
          <ul className="list-disc list-inside">
            <li>Pending</li>
            <li>Fulfilled</li>
            <li>Rejected</li>
          </ul>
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
            href="/comSci/javascript/async/promises/promises1"
            label=" Click to Viewing"
            target="/blank"
          />
        </section>

        <section className="w-full space-4 mt-12">
          <h1 className="text-3xl text-black font-bold">
            JavaScript Promise Examples
          </h1>
          <h2 className="text-2xl text-black font-bold mt-5">
            Example Using Callback:
          </h2>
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
          <h2 className="text-2xl text-black font-bold">
            Example Using Promise:
          </h2>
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
            href="/comSci/javascript/async/promises/promise2"
            label=" Click to Viewing"
            target="/blank"
          />

          <h1 className="text-3xl text-blue-800 font-bold mt-10 text-center">
            JavaScript Promise Summary
          </h1>
          <h2 className="text-2xl text-black font-bold mt-10">
            Example Using Promise:
          </h2>
          <div className="mb-6">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={code4}
            />
          </div>
          <Button
            className="px-6"
            href="/comSci/javascript/async/promises/promise4"
            label=" Click to Viewing"
            target="/blank"
          />
        </section>
      </div>
    </div>
  );
}

export default Page;
