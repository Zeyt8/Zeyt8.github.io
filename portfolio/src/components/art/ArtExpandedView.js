import { React, useState, useEffect } from "react";

import classes from "./ArtExpandedView.module.css";

function ArtExpandedView({ project }) {

    const [mediaData, setMediaData] = useState([]);
    
    useEffect(() => {
        const loadMedia = async () => {
            const response = await fetch(`${project.screenshotPath}/media.json`);
            const files = await response.json();
            const media = files.map(file => {
                const ext = file.split('.').pop().toLowerCase();
                const isVideo = ['mp4', 'webm', 'ogg'].includes(ext);
                return {
                    url: `${project.screenshotPath}/${file}`,
                    video: isVideo
                };
            });
            setMediaData(media);
        };

        loadMedia();
    }, [project.screenshotPath]);

    return (
        <div className={classes.expandedView}>
            <div className={classes.topSection}>
                {mediaData.map((item) => (
                    <div className={classes.imageContainer}>
                        <img className={classes.image} src={item.url} />
                    </div>
                ))}
            </div>
            <div className={classes.description}>
                <p>{project.description}</p>
            </div>
        </div>
    );
}

export default ArtExpandedView;