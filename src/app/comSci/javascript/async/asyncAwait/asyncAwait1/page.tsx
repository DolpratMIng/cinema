"use client";
import React, { useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";

function Page() {
  const code = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Async/Await Chores</title>
</head>
<body>
  <p class="text-4xl font-bold my-5" id="demo"></p>

<script>
function walkDog(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const dogWalked = true;
            if(dogWalked){
                resolve("You walk the dog 🐕");
            } else {
                reject("You DIDN'T walk the dog");
            }
        }, 1500);
    });
}

function cleanKitchen(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const kitchenCleaned = true;
            if(kitchenCleaned){
                resolve("You clean the kitchen 🧹");
            } else {
                reject("You DIDN'T clean the kitchen");
            }
        }, 2500);
    });
}

function takeOutTrash(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const trashTakenOut = true;
            if(trashTakenOut){
                resolve("You take out the trash ♻");
            } else {
                reject("You DIDN'T take out the trash");
            }
        }, 500);
    });
}

async function doChores(){
    try {
        const walkDogResult = await walkDog();
        document.getElementById("demo").innerHTML += walkDogResult + "<br>";

        const cleanKitchenResult = await cleanKitchen();
        document.getElementById("demo").innerHTML += cleanKitchenResult + "<br>";

        const takeOutTrashResult = await takeOutTrash();
        document.getElementById("demo").innerHTML += takeOutTrashResult + "<br>";

        document.getElementById("demo").innerHTML += "You finished all the chores!";
    } catch(error){
        document.getElementById("demo").innerHTML += error;
    }
}

doChores();
</script>
</body>
</html>
`;

  useEffect(() => {
    document.title = "Async/Await1";

    function walkDog(): Promise<string> {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const dogWalked = true;
          if (dogWalked) {
            resolve("You walk the dog 🐕");
          } else {
            reject("You DIDN'T walk the dog");
          }
        }, 1500);
      });
    }

    function cleanKitchen(): Promise<string> {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const kitchenCleaned = true;
          if (kitchenCleaned) {
            resolve("You clean the kitchen 🧹");
          } else {
            reject("You DIDN'T clean the kitchen");
          }
        }, 2500);
      });
    }

    function takeOutTrash(): Promise<string> {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const trashTakenOut = true;
          if (trashTakenOut) {
            resolve("You take out the trash ♻");
          } else {
            reject("You DIDN'T take out the trash");
          }
        }, 500);
      });
    }

    async function doChores() {
      try {
        const demo = document.getElementById("demo");
        if (!demo) return;

        const walkDogResult = await walkDog();
        demo.innerHTML += walkDogResult + "<br>";

        const cleanKitchenResult = await cleanKitchen();
        demo.innerHTML += cleanKitchenResult + "<br>";

        const takeOutTrashResult = await takeOutTrash();
        demo.innerHTML += takeOutTrashResult + "<br>";

        demo.innerHTML += "You finished all the chores!";
      } catch (error) {
        const demo = document.getElementById("demo");
        if (demo) demo.innerHTML += error as string;
      }
    }

    doChores();
  }, []);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <div className="h-[90px]"></div>
      <div className="flex-grow w-full bg-red-800 flex flex-col py-10 px-2">
        <div className="w-full flex flex-grow gap-x-2">
          <div className="h-[1830px] w-[50%]">
            <div className="w-full h-full ml-5 mt-[-41px]">
              <CodeBlock
                language="jsx"
                filename="DummyComponent.jsx"
                highlightLines={[9, 13, 14, 18]}
                code={code}
              />
            </div>
          </div>
          <div className="h-[820px] w-[50%] bg-white rounded-lg">
            <div className="m-2 mt-7">
              <h1 className="text-4xl font-bold">JavaScript Promise Object</h1>
              <h2 className="text-3xl font-bold my-5">{"The then() Method"}</h2>
              <p className="text-4xl font-bold my-5" id="demo"></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
