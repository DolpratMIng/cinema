import React from "react";
import { CodeBlock } from "@/components/ui/code-block";

function page() {
  const code = `<!DOCTYPE html>
<html>
<body>
<h1>JavaScript Arrays</h1>
<h2>The forEach() Method</h2>

<p>Call a function once for each array element:</p>

<p id="demo"></p>

<script>
const numbers = [45, 4, 9, 16, 25];

let txt = "";
numbers.forEach(myFunction);
document.getElementById("demo").innerHTML = txt;

function myFunction(value, index, array) {
  txt += value + "<br>"; 
}
</script>

</body>
</html>`;
  return (
    <div className="bg-background min-h-screen flex justify-center">
      <div className="w-[65%] ml-20 p-5">
        <h1 className=" text-black font-bold text-3xl mb-2">
          <span className="text-white">{"forEach()"}</span> method
        </h1>
        <section className="text-xl/[50px] text-black font-bold mb-10">
          <p>
            The <span className="text-white">forEach()</span> method calls a
            function {`(a callback function)`} once for each array element.
          </p>
          <p>Note that the function takes 3 arguments:</p>
          <ul className="list-disc list-inside">
            <li>the value of the current element</li>
            <li>the index of the current element</li>
            <li>the array itself</li>
          </ul>
        </section>

        <div className="max-w-3xl w-full">
          <h2 className="text-2xl text-black font-bold">Code Example:</h2>
          <CodeBlock
            language="jsx"
            filename="DummyComponent.jsx"
            highlightLines={[9, 13, 14, 18]}
            code={code}
          />
        </div>
      </div>
    </div>
  );
}

export default page;
