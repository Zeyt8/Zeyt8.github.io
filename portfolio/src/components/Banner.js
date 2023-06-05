import classes from "./Banner.module.css";

function Banner() {
    return (
        <div className={"container-fluid " + classes.bgImage}>
            <div className="row">
                <div className={"col-lg-12 col-md-12 col-sm-12 col-xs-12 " + classes.bigText}>
                    <h2 className={classes.bigTitle}>Hello there, I am Bogdan</h2>
                    <p className={classes.bigDesc}>Welcome to my portfolio</p>
                </div>
            </div>
        </div>
    )
}

export default Banner;
