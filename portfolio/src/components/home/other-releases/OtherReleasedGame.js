import { Row, Col, Image, Button } from 'react-bootstrap';

function OtherReleasedGame(props) {
	return (
		<Row className="mt-4 pt-4 d-flex align-items-center" style={{ '--order': '1', '--fromSide': '-1' }}>
			<Col lg={5}>
				<Image className="card-img-top" src={props.image} alt="Card image" style={{ width: '100%' }} />
			</Col>
			<Col lg={7}>
				<h1 className="text-lg-start" style={{ fontSize: '2rem', paddingBottom: '5px' }}>
					{props.title}
					<Button href={props.subpage} variant="success" style={{ marginLeft: '5px' }}>Read More</Button>
				</h1>
				{props.description}
				{props.widget}
			</Col>
		</Row>
	);
}

export default OtherReleasedGame;
