import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Snails in Peril",
    bgColor: "#211d4c",
    bgImage: "url('../img/Snailz/header.png')",
    bgColor2: "#346c30",
    bgColor3: "#2B453E",
    title: "Week Sauce (Apr 2022)",
    titleColor: "#000000",
    textColor: "#98e081",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/1510265?linkback=true&amp;bg_color=4c4877&amp;fg_color=98e081&amp;link_color=98e081&amp;border_color=346c30"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/snails-in-peril">Snails in Peril by Zeyt8, TheDarkVoice</a></iframe>
}
const MEDIA = [
    {
        url: "../img/Snailz/1.png",
        video: false
    },
    {
        url: "../img/Snailz/2.png",
        video: false
    },
    {
        url: "../img/Snailz/3.png",
        video: false
    },
    {
        url: "../img/Snailz/4.png",
        video: false
    },
    {
        url: "../img/Snailz/5.png",
        video: false
    },
    {
        url: "../img/Snailz/6.png",
        video: false
    },
    {
        url: "../img/Snailz/7.png",
        video: false
    },
    {
        url: "../img/Snailz/8.png",
        video: false
    },
    {
        url: "../img/Snailz/9.png",
        video: false
    },
    {
        url: "../img/Snailz/10.png",
        video: false
    },
    {
        url: "../img/Snailz/11.png",
        video: false
    },
    {
        url: "../img/Snailz/12.png",
        video: false
    },
    {
        url: "../img/Snailz/13.png",
        video: false
    },
    {
        url: "../img/Snailz/14.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            You have to go through a series of levels while controlling 2 snails with different abilities.
		</p>
		<p style={{ color: DATA.textColor }}>
            The snails work together to evade the evil snails who want them captured and to unlock the path forward.
		</p>
        <p style={{ color: DATA.textColor }}>
            Stealth and subtilty is the key element here as evil snails are way too powerfull to be taken up front.
            Puzzles will be challenging the cooperation between the snails.
		</p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            This project was part of the event "Week Sauce (Apr 2022)". The theme was the name of a band of our own
            choosing, ours being Snail. I was the programmer of the team.
        </p>
        <p style={{ color: DATA.textColor }}>
            We had any 7 days, not necessarily consecutive days in the month of april to make the game. Due to our busy
            schedule, we only used 3 of those days. One month after the jam we worked on the game for another 3 days. We
            redid the entire design and implemeted the remaining ideas we had.
        </p>
        <p style={{ color: DATA.textColor }}>
            Within this project I handled the general direction of the game. As the only programmer I took part in all
            of the development pipeline of the game. My work ranged from player controlls to AI behaviour using state
            machines to procedural meshes and animation.
        </p>
        <p style={{ color: DATA.textColor }}>
            I was in charge of the level design of the reworked level we made after the jam.
        </p>
    </div>
}

function SnailsInPeril() {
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

export default SnailsInPeril;