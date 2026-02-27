"use client";
import React, { useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";
import Button from "@/components/ui/buttonmenu";

function page() {
  const preview1 = `async function myFunction() {
  return "Hello";
}`;

  const preview2 = `function myFunction() {
  return Promise.resolve("Hello");
}`;

  const preview3 = `myFunction().then(
  function(value) { /* code if successful */ },
  function(error) { /* code if some error */ }
);`;

  const code1 = `function walkDog(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const dogWalked = true;

            if(dogWalked){
                resolve("You walk the dog 🐕");
            }
            else{
                reject("You DIDN'T walk the dog");
            }
        }, 1500);
    });
}
    
function cleanKitchen(){}

function takeOutTrash(){}

async function doChores(){
    try {
        const walkDogResult = await walkDog();
        document.getElementById("demo").innerHTML += walkDogResult + "<br>";

        const cleanKitchenResult = await cleanKitchen();
        document.getElementById("demo").innerHTML += cleanKitchenResult + "<br>";

        const takeOutTrashResult = await takeOutTrash();
        document.getElementById("demo").innerHTML += takeOutTrashResult + "<br>";

        document.getElementById("demo").innerHTML += "You finished all the chores! 🎉";
    } catch(error){
        document.getElementById("demo").innerHTML += error;
    }
}

doChores();`;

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
    document.title = "Asyn/Await";
  }, []);

  return (
    <div className="bg-background min-h-screen flex justify-center">
      <div className="w-[65%] ml-20 p-5">
        <h1 className=" text-black font-bold text-3xl mb-2">
          JavaScript<span className="text-white"> Asyn/Await</span>
        </h1>
        <section className="text-xl/[50px] text-black font-bold mb-10">
          <p className="text-2xl">
            "async and await make promises easier to write"
          </p>
          <p>
            <span className="text-white font-bold">async</span> makes a function
            return a Promise
          </p>
          <p>
            <span className="text-white font-bold">await</span> makes a function
            wait for a Promise
          </p>
          <h2 className="text-3xl">Async Syntax</h2>
          <p>
            The keyword <span className="text-white font-bold">async</span>{" "}
            before a function makes the function return a promise:
          </p>
          <h2 className="text-2xl">Example</h2>
          <div className="max-w-3xl  w-full">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={preview1}
            />
          </div>
          <p>Is the same as:</p>
          <div className="max-w-3xl  w-full">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={preview2}
            />
          </div>
        </section>

        <section className="w-full space-4 mt-32">
          <p className="text-xl text-black font-bold">
            Here is how to use the Promise:
          </p>
          <div className="max-w-3xl  w-full">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={preview3}
            />
          </div>

          <h1 className="text-3xl text-blue-800 font-bold mt-10 text-center">
            JavaScript Async/Await Summary
          </h1>
          <h2 className="text-2xl text-black font-bold mt-10">Example 1:</h2>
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
            href="/comSci/javascript/async/asyncAwait/asyncAwait1"
            label=" Click to Viewing"
            target="/blank"
          />
        </section>
      </div>
    </div>
  );
}

export default page;
