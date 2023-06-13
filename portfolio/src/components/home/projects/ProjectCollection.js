import { Row, Col } from "react-bootstrap";
import { useState } from "react";
import VisibilitySensor from "react-visibility-sensor";

import ProjectCard from "./ProjectCard";

function ProjectCollection(props) {
    const [inProp, setInProp] = useState(false);

    const handleChange = (visible) => {
        if (!inProp) {
            setInProp(visible);
        }
    };

    return (
        <Row>
            {props.data.map((item, i) => {
                let delay = i * 200;
                return <VisibilitySensor onChange={handleChange} partialVisibility>
                    <Col lg={4} className={"mt-4 " + (inProp ? "end" : "start")} style={{ "--delay": `${delay}ms`, "--dir": -1 }}>
                        <ProjectCard title={item.title} subtitle={item.subtitle} description={item.description} image={item.image} subpage={item.subpage} engine={item.engine} />
                    </Col>
                </VisibilitySensor>;
            })}
        </Row>
    );
}

export default ProjectCollection;