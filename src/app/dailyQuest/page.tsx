"use client";
import React from "react";
import { useState } from "react";
import ButtonMenu from "@/components/ui/buttonmenu";

function page() {
  // create date
  const currentDate = new Date();

  const day = currentDate.getDate();
  const month = currentDate.getMonth() + 1; // Get month (0-11), so add 1 to make it 1-12
  const year = currentDate.getFullYear();
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();

  // Format: Day/Month/Year Time
  const formattedDateTime = `${day}/${month}/${year} ${hours}:${
    minutes < 10 ? "0" + minutes : minutes
  }`;

  const [dailyEntryCount, setDailyEntryCount] = useState(0);
  const [streakCount, setStreakCount] = useState(0);
  const [latestEntry, setLatestEntry] = useState(formattedDateTime);

  //function alert
  function acceptQuest() {
    alert("Daily Quest Accepted!" + formattedDateTime);
    setDailyEntryCount(dailyEntryCount + 1);
    setStreakCount(streakCount + 1);
  }

  return (
    <div className="min-h-screen bg-background flex justify-center">
      <div className="min-h-screen w-[65%] text-center p-5">
        <h1 className="text-foreground text-4xl">Daily Quest</h1>
        <div className="gap-y-20 flex flex-col text-5xl items-center">
          <p className="mt-20 text-5xl">Daily Entry Count: {dailyEntryCount}</p>
          <p>Streak Count: {streakCount}</p>
          <p>Latest Entry: {latestEntry}</p>
          <ButtonMenu
            href=""
            label="Accept the Quest"
            className="px-10"
            onClick={acceptQuest}
          />
        </div>
      </div>
    </div>
  );
}

export default page;
