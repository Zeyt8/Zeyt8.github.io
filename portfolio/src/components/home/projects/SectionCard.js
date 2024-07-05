import classes from './SectionCard.module.css';

function SectionCard(props) {
	return (
		<div className={classes.sectionCard}>
			<img className={classes.cardImage} src={props.image} />
			<div className={classes.desc}>
				<p1 className={classes.cardTitle}>{props.title}</p1>
				<p1 className={classes.cardText}>{props.description}</p1>
				<div style={{textAlign: "center"}}>
					<button className={classes.button}>Expand</button>
				</div>
			</div>
		</div>
	);
}

export default SectionCard;