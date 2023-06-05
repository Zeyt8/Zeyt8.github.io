import { Card, Button } from 'react-bootstrap';

import classes from './SectionCard.module.css';

function SectionCard(props) {
	return (
		<Card className={classes.sectionCard}>
			<Card.Img src={props.image} alt="Card image" style={{ height: '100%' }} />
			<div className="card-img-overlay d-flex flex-column">
				<Card.Title className={"mb-auto p-2 " + classes.cardTitle}>{props.title}</Card.Title>
				<Card.Text className={"p-0 " + classes.cardText} style={{ textAlign: 'center' }}>
					{props.description}
				</Card.Text>
				<div className="text-center p-0">
					<Button variant="success" type="button">Expand</Button>
				</div>
			</div>
		</Card>
	);
}

export default SectionCard;