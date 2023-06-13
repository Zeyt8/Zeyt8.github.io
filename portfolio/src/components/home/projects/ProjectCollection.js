import { Row, Col } from "react-bootstrap";
import { useState } from "react";
import { CSSTransition } from "react-transition-group";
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
                    <CSSTransition in={inProp} timeout={1000 + delay} classNames="myNode">
                        <Col lg={4} className="mt-4" style={{ "--delay": `${delay}ms` }}>
                            <ProjectCard title={item.title} subtitle={item.subtitle} description={item.description} image={item.image} subpage={item.subpage} engine={item.engine} />
                        </Col>
                    </CSSTransition>
                </VisibilitySensor>;
            })}
        </Row>
    );
}

export default ProjectCollection;