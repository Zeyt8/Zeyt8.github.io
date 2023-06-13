import { Row, Col, Image, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function OtherReleasedGame(props) {
	return (
		<Row className="mt-4 pt-4 d-flex align-items-center">
			<Col lg={5}>
				<Image className="card-img-top" src={props.image} alt="Card image" style={{ width: '100%' }} />
			</Col>
			<Col lg={7}>
				<h1 className="text-lg-start" style={{ fontSize: '2rem', paddingBottom: '5px' }}>
					{props.title}
					<Link to={props.subpage}><Button variant="success" style={{ marginLeft: '5px' }}>Read More</Button></Link>
				</h1>
				{props.description}
				{props.widget}
			</Col>
		</Row>
	);
}

export default OtherReleasedGame;
