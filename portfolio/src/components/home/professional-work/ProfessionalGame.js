import { Row, Col, Image, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProfessionalGame(props) {
	return (
		<Row className="mt-4 pt-4 d-flex align-items-center">
			<Col lg={7}>
				<h1 className="text-lg-start" style={{ fontSize: '2rem', paddingBottom: '5px' }}>{props.title}</h1>
				{props.description}
				{props.widget}
			</Col>
			<Col lg={5}>
				<a style={{ color: 'inherit', textDecoration: 'inherit' }}>
					<Link to={props.subpage}><Image className="card-img-top" src={props.image} alt="Card image" style={{ width: '100%' }} /></Link>
				</a>
				<div className="text-center" style={{ paddingBottom: '5px', paddingTop: '20px' }}>
					<Link to={props.subpage}><Button variant="success" size="lg">Read More</Button></Link>
				</div>
			</Col>
		</Row>
	);
}

export default ProfessionalGame;
