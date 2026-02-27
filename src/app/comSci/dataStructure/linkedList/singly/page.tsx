import React from "react";
import { CodeBlock } from "@/components/ui/code-block";

function page() {
  const code = `#include <iostream> // Include the input/output stream library
using namespace std; // Use the standard namespace to avoid writing std:: everywhere

// Define the Node class for a singly linked list
class Node {
public:
  int data;     // Data to store in the node
  Node *next;   // Pointer to the next node in the list

  // Constructor to initialize the node with data and set next to nullptr
  Node(int data) {
    this->data = data;      // Assign the data passed to this object
    this->next = nullptr;   // Initially, this node doesn't point to any other node
  }
};

// Function to print the contents of the linked list
void printList(Node *n) {
  while (n != nullptr) {           // Traverse until the end of the list
    cout << n->data << " ";        // Print the current node's data
    n = n->next;                   // Move to the next node
  }
}

int main() {
  // Create individual nodes using 'new' to allocate memory dynamically
  Node *head = new Node(1);      // First node with data 1
  Node *second = new Node(2);    // Second node with data 2
  Node *third = new Node(3);     // Third node with data 3

  // Link the nodes together to form the list: head -> second -> third
  head->next = second;           // First node points to second
  second->next = third;          // Second node points to third

  // Print the linked list starting from the head
  printList(head);               // Expected output: 1 2 3

  return 0; // Indicate successful program termination
}
`;
  return (
    <div className="bg-background min-h-screen flex justify-center">
      <div className="w-[65%] ml-20 p-5">
        <h1 className=" text-black font-bold text-3xl mb-2">
          <span className="text-white">{"Singly"}</span> Linked List
        </h1>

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
