import { Row } from "react-bootstrap";

import ProjectCard from "./ProjectCard";

function ProjectCollection(props) {
    return (
        <Row>
            {props.data.map(item => <ProjectCard title={item.title} subtitle={item.subtitle} description={item.description} image={item.image} subpage={item.subpage} engine={item.engine}/>)}
        </Row>
    );
}

export default ProjectCollection;