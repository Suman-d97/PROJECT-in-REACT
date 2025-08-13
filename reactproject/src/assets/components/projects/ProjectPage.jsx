import React from "react";
import Image from "react-bootstrap/Image";
import './Projects.css'
import { Card } from "react-bootstrap";
function ProjectPage(props) {
  console.log(props);

  return (
    <div className="ProjectImages">
      <Image className="hover-image"  src={props.item.img} thumbnail />
      <Card className="projectPrice">Price : {props.item.price}</Card>
    </div>
  );
}

export default ProjectPage;
