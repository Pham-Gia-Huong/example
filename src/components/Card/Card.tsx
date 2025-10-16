import React, { ReactNode } from "react";
import "./Card.scss";

type CardProps = {
  children: ReactNode;
};
const Card = (props: CardProps) => {
  return (
    <div className="card">
      <div className="card-container">{props.children}</div>
    </div>
  );
};

export default Card;
