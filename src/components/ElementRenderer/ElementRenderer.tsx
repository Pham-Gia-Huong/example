import React, { useMemo } from "react";

type ElementNode = {
  tag: string;
  props?: Record<string, any>;
  children?: (ElementNode | string)[];
};
type Props = {
  node: ElementNode;
};
const ElementRenderer = (props: Props) => {
  const isValidTag = (tag: string) => {
    return document.createElement(tag).toString() !== "[object HTMLUnknownElement]";
  };

  const validTag = isValidTag(props.node?.tag) ? props.node.tag : "div";

  const childNodes = useMemo(() => {
    return props.node.children?.map((childNode) => {
      if (childNode && typeof childNode === "string") return childNode;
      return <ElementRenderer node={childNode as ElementNode} />;
    });
  }, [props.node.children]);

  return React.createElement(validTag, props.node.props, childNodes);
};

export default ElementRenderer;
