"use client";

import type { DragEndEvent } from "@dnd-kit/core"; // import type { DragEndEvent } from "@dnd-kit/core";
import React, { useState } from "react";
import {
  // import something from "@dnd-kit/core";
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core"; // import something from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";

interface SortableItemProps {
  // some interface
  id: string;
  href: string | undefined;
  children: React.ReactNode;
  active: boolean;
}

const SortableItem: React.FC<SortableItemProps> = ({
  id,
  href,
  children,
  active,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <a
        href={href || ""}
        className={clsx(
          "block cursor-move rounded-lg  p-2",
          active
            ? "border-green-400 bg-green-400 border-2"
            : "h-12 bg-transparent text-white/0"
        )}
        onClick={(e) => isDragging && e.preventDefault()}
      >
        {children}
      </a>
    </div>
  );
};

function Page() {
  const emptyGrid = 18;
  const emptyArray = Array.from({ length: emptyGrid }, (_, i) => ({
    id: "e" + i,
    href: undefined,
    text: "",
    active: false,
  }));

  const [items, setItems] = useState([
    { id: "buddha", href: "/buddha", text: "Buddhism", active: true },
    { id: "education", href: "/education", text: "Education", active: true },
    { id: "joke", href: "/joke", text: "Quote of Jokes", active: true },
    { id: "comsci", href: "/comSci", text: "Com science", active: true },
    {
      id: "animeCha",
      href: "/animeCha",
      text: "Anime Cha",
      active: true,
    },
    ...emptyArray,
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over?.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className="bg-cinema flex min-h-screen w-full flex-col items-center bg-cover bg-center">
      <p className="p-5 text-center text-4xl font-extrabold text-green-400">
        Welcome to Menu
      </p>

      <div className="mb-4 h-96 w-[30%] rounded-lg border-2 border-white bg-[rgba(0,0,0,0.5)] backdrop-blur">
        <p className="p-2 text-center text-xl font-bold text-red-500">
          List of interests
        </p>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <div
            className="grid grid-cols-3 place-items-center gap-x-4 gap-y-3 p-3 font-bold text-black"
            id="mylist-container"
          >
            <SortableContext
              items={items.map((item) => item.id)}
              strategy={horizontalListSortingStrategy}
            >
              {items.map((item) => (
                <SortableItem
                  key={item.id}
                  id={item.id}
                  href={item.href}
                  active={item.active}
                >
                  {item.text}
                </SortableItem>
              ))}
            </SortableContext>
          </div>
        </DndContext>
      </div>
    </div>
  );
}

export default Page;
