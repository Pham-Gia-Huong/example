import ElementRenderer from "@/components/ElementRenderer/ElementRenderer";
import React from "react";

const DynamicElement = () => {
  const node = {
    tag: "div",
    props:{
        style: {
            display: "flex",
            flexDirection: "column",
            alignItems:"start"
          },
    },
    children: [
      {
        tag: "h1",
        children: ["this is h1 title"],
      },
      {
        tag: "span",
        children: ["this is span element"],
      },
      {
        tag: "button",
        props: {
          onClick: () => {
            alert("hehehe");
          },
        },
        children: ["show aleart"],
      },
    ],
  };

  return (
    <div>
      <ElementRenderer node={node} />
    </div>
  );
};

export default DynamicElement;
