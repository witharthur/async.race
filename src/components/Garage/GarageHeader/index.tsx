import { Row, Col } from "antd";
import CatFormContainer from "@containers/CatFormContainer";
import CatControls from "@components/Cat/CatControls";
import CatGenerate from "@components/Cat/CatGenerate";

import "./index.css";

function GarageHeader() {
  return (
    <>
      {/* <Title text="async" /> */}
      <Row className="garage-header">
        <Col>
          <CatFormContainer />
        </Col>
        <Col flex={1}>
          <CatGenerate />
        </Col>
        <Col>
          <CatControls />
        </Col>
      </Row>
    </>
  );
}

export default GarageHeader;