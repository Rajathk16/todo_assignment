"use client";
import React from "react";
import todoStore from "../dataStore/page";
export default function Todos() {
  const { todos } = todoStore();
  return (
    <div className="flex flex-col">
      {todos.length == 0 ? (
        <div className="m-4 p-2">No todos yet. Create one first!</div>
      ) : (
        todos.map((todo, index) => {
          return (
            <div key={index} className="border-2 border-yellow-500 bg-yellow-100 m-4 p-2">
              <div>{todo.name}</div>
              <div>{todo.status}</div>
            </div>
          );
        })
      )}
    </div>
  );
}
