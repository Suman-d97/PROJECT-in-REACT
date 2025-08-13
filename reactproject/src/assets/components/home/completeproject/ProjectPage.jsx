
import { Image } from "react-bootstrap";

function ProjectPage(props) {
  console.log(props);

  return (
    <div className="projectimg">
      <Image src={props.item.img} thumbnail />
      <div className="price">{props.item.price}</div>
    </div>
  );
}

export default ProjectPage;
