import React from "react";
import Button from "@/components/ui/buttonmenu";

function page() {
  return (
    <div className="min-h-screen bg-background flex justify-center">
      <div className="w-[65%] flex flex-col items-center">
        <h1 className="text-center text-white font-bold text-4xl p-3 mb-10">
          Javascript
        </h1>
        <div className="grid grid-cols-3 gap-x-20 gap-y-10">
          <Button
            href="/comSci/javascript/async/callBack"
            label="JS Callbacks"
          />
          <Button
            href="/comSci/javascript/async/asynchronous"
            label="JS Asynchronous"
          />
          <Button
            href="/comSci/javascript/async/promises"
            label="JS Promises"
          />
          <Button
            href="/comSci/javascript/async/asyncAwait"
            label="JS Asyn/Await"
          />
        </div>
      </div>
    </div>
  );
}

export default page;
