import React from "react";
import MediaGallery from "./MediaGallery"

import classes from "./ProjectExpandedView.module.css";

function ProjectExpandedView({ project }) {
    return (
        <div className={classes.expandedView}>
            <div className={classes.topSection}>
                <div className={classes.mediaGallery}>
                    <MediaGallery folderPath={project.screenshotPath} />
                </div>
                <div className={classes.steamWidget}>
                    {project.widget}
                </div>
            </div>
            <div className={classes.description}>
                <p>{project.description}</p>
            </div>
        </div>
    );
}

export default ProjectExpandedView;