import React from "react";

function page() {
  return (
    <div className="bg-red-900 min-h-screen flex flex-col">
      <p className="text-center text-4xl p-4 mb-5 text-green-700 font-bold">
        Welcome to AIT University
      </p>

      <div className="flex mb-7">
        <img
          src="../../../AIT.jpg"
          alt="AIT University"
          className="w-1/2 h-[600px] rounded-lg ml-4"
        />
        <div className="w-1/2 flex flex-col items-center gap-y-4 mt-40">
          <p className="text-3xl text-green-600 font-bold">AIT</p>
          <p className="text-2xl text-white font-bold">
            Asian Institute of Technology
          </p>
          <p className="w-[80%] text-xl text-white">
            AIT is an international English-speaking postgraduate institution,
            focusing on engineering, environment, and management studies.
          </p>
        </div>
      </div>

      <p className="text-center p-4 text-green-700 font-bold text-4xl">
        Academic Programs
      </p>

      <div className="flex mb-7">
        <div className="w-1/2 flex flex-col items-center gap-y-4 mt-40">
          <p className="text-2xl text-green-600 font-bold">
            Computer Science (CS)
          </p>
          <p className="w-[80%] text-xl text-white">
            This field of study fosters high-level teaching and research in
            computer science and aims to meet the growing regional demand for
            persons skilled in various aspects of computing.
          </p>
        </div>
        <img
          src="../../../computerscience.jpg"
          alt="Computer Science"
          className="w-1/2 h-[600px] rounded-lg ml-4"
        />
      </div>

      <div className="flex mb-7">
        <img
          src="../../../dataAI.jpg"
          alt="Data Science and AI"
          className="w-1/2 h-[600px] rounded-lg ml-4"
        />
        <div className="w-1/2 flex flex-col items-center gap-y-4 mt-40">
          <p className="text-2xl text-green-600 font-bold">
            Data Science and AI (DSAI)
          </p>
          <p className="w-[80%] text-xl text-white">
            Data Science (DS) is concerned with the extraction of useful
            knowledge from data sets. It is closely related to the fields of
            computer science, mathematics, and statistics.
          </p>
        </div>
      </div>
    </div>
  );
}

export default page;
