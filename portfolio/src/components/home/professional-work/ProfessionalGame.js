import { Link } from 'react-router-dom';
import classes from './ProfessionalGame.module.css';

function ProfessionalGame(props) {
	return (
		<div className={classes.game}>
			<div className={classes.desc}>
				<h1 className={classes.title}>{props.title}</h1>
				{props.description}
				{props.widget}
			</div>
			<div className={classes.photo}>
				<a style={{ color: 'inherit', textDecoration: 'inherit' }}>
					<Link to={props.subpage}><img src={props.image} alt="Card image" style={{ width: '100%' }} /></Link>
				</a>
				<div style={{ textAlign: 'center', paddingBottom: '5px', paddingTop: '20px' }}>
					<Link to={props.subpage}><button className={classes.button}>Read More</button></Link>
				</div>
			</div>
		</div>
	);
}

export default ProfessionalGame;
