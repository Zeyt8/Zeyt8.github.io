import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Root Rot",
    bgColor: "#d46969",
    bgImage: "url('../img/Root Rot/header.png')",
    bgColor2: "#e9d996",
    bgColor3: "#DFA180",
    title: "Global Game Jam 2023",
    titleColor: "#282828",
    textColor: "#282828",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/1910343?linkback=true&amp;bg_color=b84d4d&amp;fg_color=282828&amp;link_color=af060f&amp;border_color=e9d996"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/root-rot">Root Rot by Zeyt8</a></iframe>,
}
const MEDIA = [
    {
        url: "../img/Root Rot/1.png",
        video: false
    },
    {
        url: "../img/Root Rot/2.png",
        video: false
    },
    {
        url: "../img/Root Rot/3.png",
        video: false
    },
    {
        url: "../img/Root Rot/4.png",
        video: false
    },
    {
        url: "../img/Root Rot/5.png",
        video: false
    },
    {
        url: "../img/Root Rot/6.png",
        video: false
    },
    {
        url: "../img/Root Rot/7.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            You are a bush that has the ability to shoot and control roots. You can use these roots to grab onto objects and move yourself or the objects.
		</p>
		<p style={{ color: DATA.textColor }}>
            The game is full of enemies, platforms and hazards that you can use.
		</p>
        <p style={{ color: DATA.textColor }}>
            The game plays like a hack and slash action game. You are very powerful and enemies die easily.
            The game is meant to be played in a fast paced manner, grabbing onto enemies and throwing them around constantly.
		</p>
        <p style={{ color: DATA.textColor }}>
            Almost everything in the game is interactable, so use the environment to your advantage.
		</p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            This project was part of the event "Global Game Jam 2023". We had 48 hours to create a game with the theme "Roots".
        </p>
        <p style={{ color: DATA.textColor }}>
            I was in charge of many things in this project. As a programmer, I worked on programming the level mechanics and the game's general framework and integrating movement and AI with the other stuff.
        </p>
        <p style={{ color: DATA.textColor }}>
            I managed materials, shaders, audio and general polishing. I also worked on the level design.
        </p>
        <p style={{ color: DATA.textColor }}>
            The great focus of this game jam was on polish and I am glad that we managed to achieve that.
            We spent time on adding small details, like a lot of animations, particle effects etc. and making the game feel good to play.
        </p>
        <p style={{ color: DATA.textColor }}>
            Code wise, we put emphasis on separating systems and making them as modular as possible. All of our prefabs have almost no dependencies and work by themselves.
            This allowed us to add new features and mechanics very easily and we ran into almost no bugs once we put everything together.
        </p>
        <p style={{ color: DATA.textColor }}>
            The experience was great and I am delighted that I was part of this project.
        </p>
    </div>
}

function RootRot() {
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

export default RootRot;