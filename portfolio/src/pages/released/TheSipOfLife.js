import ProjectPage from "../ProjectPage";

const DATA = {
    name: "The Sip of Life",
    bgColor: "#005f5f",
    bgImage: "url('../img/The Sip of Life/header.PNG')",
    bgColor2: "#1c1c1c",
    bgColor3: "#0E3E3E",
    title: "The Sip of Life",
    titleColor: "#af005f",
    textColor: "#00e45f",
}
const MEDIA = [
    {
        url: "../img/The Sip of Life/1.mp4",
        video: true
    },
    {
        url: "../img/The Sip of Life/2.mp4",
        video: true
    },
    {
        url: "../img/The Sip of Life/3.mp4",
        video: true
    },
    {
        url: "../img/The Sip of Life/4.mp4",
        video: true
    },
    {
        url: "../img/The Sip of Life/1.png",
        video: false
    },
    {
        url: "../img/The Sip of Life/2.png",
        video: false
    },
    {
        url: "../img/The Sip of Life/3.png",
        video: false
    },
    {
        url: "../img/The Sip of Life/4.png",
        video: false
    },
    {
        url: "../img/The Sip of Life/5.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            The game is a classic, retro beat them up, side scroller. You fight groups of enemies to progress from one boss fight to another.
            The game offers 3 such boss encounters.
        </p>
        <p style={{ color: DATA.textColor }}>
            The game was based on the myth of the Iele. You play as the son of Alexander the Great looking to take revenge on the Iele for the stealing of his fathers blessed water.
        </p>
        <p style={{ color: DATA.textColor }}>
            You posses a group of attacks that are made to complement each other. We put great emphasis on the feeling of combat.
        </p>
        <p style={{ color: DATA.textColor }}>
            The twist on the theme is the synthwave visuals that we used to give a more unique and retro feel to the game. It is accompanied by old synth romanian music.
        </p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            The game was made for Tales of Us Game Jam. It was a game jam based on romanian mythology. We chose the story of the Iele for our game.
        </p>
        <p style={{ color: DATA.textColor }}>
            I played the role of programmer, taking charge of most of the game mechanics and a lot of the design.
            I also had the responsability of integrating the work of our 2D artist and tech artist with the rest of the game.
            One new thing I am glad I got experience in is doing state driven boss fights.
        </p>
        <p style={{ color: DATA.textColor }}>
            The scope turned out to be pretty large for a game jam, but we managed to get the game done and add as much polish as possible.
        </p>
        <p style={{ color: DATA.textColor }}>
            We worked on the game for a couple more days after to polish it further and be able to release it on itch.
        </p>
    </div>
}

function TheSipOfLife() {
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
            development={TEXT_DATA.development} />
    );
}

export default TheSipOfLife;