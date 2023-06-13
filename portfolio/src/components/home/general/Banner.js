import { Row, Col } from 'react-bootstrap';
import classes from './Banner.module.css';

function Banner() {
	return (
		<div className={classes.bgImage}>
			<div className="container-fluid">
				<Row>
					<Col lg={12} md={12} sm={12} xs={12} className={classes.bigText}>
						<h2 className={classes.bigTitle}>Hello there, I am Bogdan</h2>
						<p className={classes.bigDesc}>Welcome to my portfolio</p>
					</Col>
				</Row>
			</div>
		</div>
	);
}

export default Banner;
