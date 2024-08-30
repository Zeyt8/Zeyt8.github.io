import { Link } from 'react-router-dom';
import classes from './OtherReleasedGame.module.css';
import "../spectre-iso.css"

const COLOURS = {
    "Unity Engine": "label-primary",
    "Unreal Engine": "label-error",
}

function OtherReleasedGame(props) {
	return (
		<div>
			{props.dir == 0 ?
				<div className={classes.game}>
					<div className={classes.photo}>
						<div className="spectre-iso" style={{position: "relative"}}>
							<img src={props.image} alt="Card image" style={{ width: '100%' }} />
							<small className={"label label-rounded " + COLOURS[props.engine]} style={{ position: 'absolute', bottom: 5, left: 5 }}>
                        		{props.engine}
                    		</small>
                    		{props.multiplayer &&
                        		<small className={"label label-rounded label-success"} style={{ position: 'absolute', bottom: 5, left: 100 }}>
                            		Multiplayer
                        		</small>
                    		}
						</div>
					</div>
					<div className={classes.desc}>
						<h1 className={classes.title}>
							{props.title}
							<Link to={props.subpage} onClick={() => {props.pdfFile && window.open(props.pdfFile, '_blank', 'noopener,noreferrer')}}>
								<button className={classes.button}>Read More</button>
							</Link>
						</h1>
						{props.description}
						{props.widget}
					</div>
				</div>
				:
				<div className={classes.game}>
					<div className={classes.desc}>
						<h1 className={classes.title}>
							{props.title}
							<Link to={props.subpage} onClick={props.pdfFile && window.open(props.pdfFile, '_blank', 'noopener,noreferrer')}>
								<button className={classes.button}>Read More</button>
							</Link>
						</h1>
						{props.description}
						{props.widget}
					</div>
					<div className={classes.photo}>
						<div className="spectre-iso" style={{position: "relative"}}>
								<img src={props.image} alt="Card image" style={{ width: '100%' }} />
								<small className={"label label-rounded " + COLOURS[props.engine]} style={{ position: 'absolute', bottom: 5, left: 5 }}>
                    	    		{props.engine}
                    			</small>
                    			{props.multiplayer &&
                    	    		<small className={"label label-rounded label-success"} style={{ position: 'absolute', bottom: 5, left: 100 }}>
                    	        		Multiplayer
                    	    		</small>
                    			}
							</div>
						</div>
				</div>
			}
		</div>
	);
}

export default OtherReleasedGame;
