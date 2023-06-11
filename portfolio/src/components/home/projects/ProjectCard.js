import { Col, Card } from 'react-bootstrap';

import classes from './ProjectCard.module.css';
import "./spectre-iso.css"

const COLOURS = {
    "Unity Engine": "label-primary",
    "Unreal Engine": "label-error",
}

function ProjectCard(props) {
    return (
        <Col lg={4} className="mt-4 " style={{ '--order': 1, '--fromSide': -1 }}>
            <a href={props.subpage} style={{ color: 'inherit', textDecoration: 'inherit' }}>
                <Card className={classes.projectCard}>
                    <div className="card-image position-relative spectre-iso">
                        <Card.Img className="card-img-top" src={props.image} alt="Card image" style={{ width: '100%' }} />
                        <small className={"label label-rounded " + COLOURS[props.engine]} style={{ position: 'absolute', bottom: 5, left: 5 }}>
                            {props.engine}
                        </small>
                    </div>
                    <Card.Body>
                        <h4 className={classes.projectCardTitle}>{props.title}<br />{props.subtitle}</h4>
                        <Card.Text style={{ textAlign: 'justify' }}>
                            {props.description}
                        </Card.Text>
                        <div className="text-center">
                            <a href={props.subpage} className="btn btn-success">Read more</a>
                        </div>
                    </Card.Body>
                </Card>
            </a>
        </Col>
    );
}

export default ProjectCard;