"use client";
import React, { use, useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";

function Page() {
  const code = `
 <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>

  <p className="text-4xl font-bold my-5" id="demo"></p>

<script>
  function walkDog() {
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

  function cleanKitchen() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const kitchenCleaned = true;

        if (kitchenCleaned) {
          resolve("You cleaned the kitchen");
        } else {
          reject("You DIDN'T clean the kitchen");
        }
      }, 2000);
    });
  }

  function takeOutTrash() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const trashTakenOut = true;

        if (trashTakenOut) {
          resolve("You took out the trash");
        } else {
          reject("You DIDN'T take out the trash");
        }
      }, 3000);
    });
  }

  // Start the chore chain and update DOM instead of console.log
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
    });
</script>
</body>
</html> 

`;

  useEffect(() => {
    document.title = "Promise Bro Code";

    function walkDog() {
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

    function cleanKitchen() {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const kitchenCleaned = true;

          if (kitchenCleaned) {
            resolve("You cleaned the kitchen");
          } else {
            reject("You DIDN'T clean the kitchen");
          }
        }, 2000);
      });
    }

    function takeOutTrash() {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const trashTakenOut = true;

          if (trashTakenOut) {
            resolve("You took out the trash");
          } else {
            reject("You DIDN'T take out the trash");
          }
        }, 3000);
      });
    }

    // Wait for the DOM to load and assert the element exists
    const demoElement = document.getElementById("demo") as HTMLElement;

    if (demoElement) {
      walkDog()
        .then((value) => {
          console.log(value);
          demoElement.innerHTML += value + "<br>";
          return cleanKitchen();
        })
        .then((value) => {
          console.log(value);
          demoElement.innerHTML += value + "<br>";
          return takeOutTrash();
        })
        .then((value) => {
          console.log(value);
          demoElement.innerHTML += value + "<br>";
          console.log("You finished all the chores!");
          demoElement.innerHTML += "You finished all the chores!";
        })
        .catch((error) => {
          demoElement.innerHTML += error;
        });
    }
    // walkDog()
    // .then(value =>{
    //     document.getElementById("demo").innerHTML += value + "<br>";
    //     return cleanKitchen();
    // })
    // .then(value =>{
    //     document.getElementById("demo").innerHTML += value + "<br>";
    //     return takeOutTrash();
    // })
    // .then(value =>{
    //     document.getElementById("demo").innerHTML += value + "<br>";
    //     document.getElementById("demo").innerHTML += "You finished all the chores!";
    // })
    // .catch(error =>{
    //     document.getElementById("demo").innerHTML += error;
    // })
  }, []);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <div className="h-[90px]"></div>
      <div className="flex-grow w-full bg-red-800 flex flex-col py-10 px-2">
        <div className="w-full flex flex-grow gap-x-2">
          <div className="h-[1900px] w-[50%] ">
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
              <p className="text-4xl font-bold my-5" id="demo"></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
