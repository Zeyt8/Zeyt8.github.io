import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Module Wreck",
    bgColor: "#282828",
    bgImage: "url('../img/Module Wreck/1.png')",
    bgColor2: "#d1d1d1",
    bgColor3: "#7D7D7D",
    title: "Global Game Jam 2020",
    titleColor: "#222222",
    textColor: "#222222",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/1403873?linkback=true&amp;bg_color=dadada&amp;border_color=fff"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/module-wreck">Module Wreck by Zeyt8, TheDarkVoice</a></iframe>
}
const MEDIA = [
    {
        url: "../img/Module Wreck/1.png",
        video: false
    },
    {
        url: "../img/Module Wreck/2.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            You're on a mission in space. Your ship is a cheap wreck.
		</p>
		<p style={{ color: DATA.textColor }}>
            To reach the end of the level team up with your partner in fighting enemies while repairing the modules of
            your ship that keep malfunctioning. Good luck!
		</p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            This project was part of the event "Global Game Jam 2020". The theme was "Repair". I was one of the 2
            programmers.
        </p>
        <p style={{ color: DATA.textColor }}>
            This was the second time I attended Global Game Jam. With the experience from last time everything worked
            smoother. It took us a while to converge on the final design, but after that the game just fell into
            place.
        </p>
        <p style={{ color: DATA.textColor }}>
            I had the task of making the modules and player movement. I also worked on the level design and art.
        </p>
        <p style={{ color: DATA.textColor }}>
            The other participants loved our game and we got the second most votes for the best game.
        </p>
    </div>
}

function ModuleWreck() {
    return (
        <ProjectPage
            name={DATA.name}
            bgColor={DATA.bgColor}
            bgImage={DATA.bgImage}
            bgColor2={DATA.bgColor2}
            bgColor3={DATA.bgColor3}
            title={DATA.title}
            titleColor={DATA.titleColor}
            textColor={DATA.textColor}
            widget={DATA.widget}
            media={MEDIA}
            about={TEXT_DATA.about}
            development={TEXT_DATA.development}/>
    );
}

export default ModuleWreck;