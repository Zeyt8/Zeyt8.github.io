import { useState } from "react";
import VisibilitySensor from "react-visibility-sensor";

import ProjectCard from "./ProjectCard";
import classes from "./ProjectCollection.module.css";

function ProjectCollection(props) {
    const [inProp, setInProp] = useState(false);

    const handleChange = (visible) => {
        if (!inProp) {
            setInProp(visible);
        }
    };

    return (
        <div className={classes.collection}>
            {props.data.map((item, i) => {
                let delay = i * 200;
                return <VisibilitySensor onChange={handleChange} partialVisibility>
                    <div className={classes.col + (inProp ? " end" : " start")} style={{ "--delay": `${delay}ms`, "--dir": -1 }}>
                        <ProjectCard title={item.title} subtitle={item.subtitle} description={item.description} image={item.image} subpage={item.subpage} engine={item.engine} multiplayer={item.multiplayer} />
                    </div>
                </VisibilitySensor>;
            })}
        </div>
    );
}

export default ProjectCollection;