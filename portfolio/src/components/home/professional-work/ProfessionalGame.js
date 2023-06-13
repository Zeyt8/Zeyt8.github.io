import { Row, Col, Image, Button } from 'react-bootstrap';

function ProfessionalGame(props) {
	return (
		<Row className="mt-4 pt-4 d-flex align-items-center" style={{ '--order': '1', '--fromSide': '1' }}>
			<Col lg={7}>
				<h1 className="text-lg-start" style={{ fontSize: '2rem', paddingBottom: '5px' }}>{props.title}</h1>
				{props.description}
				{props.widget}
			</Col>
			<Col lg={5}>
				<a href={props.subpage} style={{ color: 'inherit', textDecoration: 'inherit' }}>
					<Image className="card-img-top" src={props.image} alt="Card image" style={{ width: '100%' }} />
				</a>
				<div className="text-center" style={{ paddingBottom: '5px', paddingTop: '20px' }}>
					<Button href={props.subpage} variant="success" size="lg">Read More</Button>
				</div>
			</Col>
		</Row>
	);
}

export default ProfessionalGame;
