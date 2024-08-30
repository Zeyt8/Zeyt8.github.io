import { Link } from 'react-router-dom';

import classes from './ProjectCard.module.css';
import "../spectre-iso.css"

const COLOURS = {
    "Unity Engine": "label-primary",
    "Unreal Engine": "label-error",
}

function ProjectCard(props) {
    return (
        <div className={classes.projectCard}>
            <Link to={props.subpage} style={{ color: 'inherit', textDecoration: 'inherit' }}>
                <div className="spectre-iso" style={{position: "relative"}}>
                    <img className={classes.cardImage} src={props.image} />
                    <small className={"label label-rounded " + COLOURS[props.engine]} style={{ position: 'absolute', bottom: 5, left: 5 }}>
                        {props.engine}
                    </small>
                    {props.multiplayer &&
                        <small className={"label label-rounded label-success"} style={{ position: 'absolute', bottom: 5, left: 100 }}>
                            Multiplayer
                        </small>
                    }
                </div>
                <div className={classes.desc}>
                    <h4 className={classes.projectCardTitle}>{props.title}<br />{props.subtitle}</h4>
                    <p style={{ textAlign: 'justify' }}>
                        {props.description}
                    </p>
                    <div style={{textAlign: "center"}}>
                        <button className={classes.button}>Read More</button>
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default ProjectCard;