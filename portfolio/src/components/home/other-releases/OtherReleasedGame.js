import { Link } from 'react-router-dom';
import classes from './OtherReleasedGame.module.css';

function OtherReleasedGame(props) {
	return (
		<div className={classes.game}>
			<div className={classes.photo}>
				<img src={props.image} alt="Card image" style={{ width: '100%' }} />
			</div>
			<div className={classes.desc}>
				<h1 className={classes.title}>
					{props.title}
					<Link to={props.subpage}><button className={classes.button}>Read More</button></Link>
				</h1>
				{props.description}
				{props.widget}
			</div>
		</div>
	);
}

export default OtherReleasedGame;
