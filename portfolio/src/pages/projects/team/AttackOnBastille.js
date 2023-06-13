import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Attack on Bastille",
    bgColor: "#eeeeee",
    bgImage: "url('../img/Attack on Bastille/header.png')",
    bgColor2: "#FFF6EA",
    bgColor3: "#BA9871",
    title: "Attack on Bastille",
    titleColor: "#222222",
    textColor: "#222222",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/1418624?linkback=true"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/attack-on-bastille">Attack on Bastille by Zeyt8</a></iframe>
}
const MEDIA = [
    {
        url: "../img/Attack on Bastille/1.png",
        video: false
    },
    {
        url: "../img/Attack on Bastille/2.png",
        video: false
    },
    {
        url: "../img/Attack on Bastille/3.png",
        video: false
    },
    {
        url: "../img/Attack on Bastille/4.png",
        video: false
    },
    {
        url: "../img/Attack on Bastille/5.png",
        video: false
    },
    {
        url: "../img/Attack on Bastille/6.png",
        video: false
    },
    {
        url: "../img/Attack on Bastille/7.png",
        video: false
    },
    {
        url: "../img/Attack on Bastille/8.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            The revolutionaries are mad at the king and they are coming to take down The Bastille.
        </p>
        <p style={{ color: DATA.textColor }}>
            You can hire royal troops or mercenaries to stomp on the revolt. Royal troops will drain your manpower, while
            mercenaries only cost you coins.
        </p>
        <p style={{ color: DATA.textColor }}>
            You have an arsenal of 3 types of units. Marksmen which stay on the roofs, swordmen which fight on the streets
            and barricades.
        </p>
        <p style={{ color: DATA.textColor }}>
            Last as long as you can. The revolution cannot be stopped, only delayed.
        </p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            I made this project together with a friend for our french class. It took us 2 days to see it completed. I
            was in charge of the programming and design and he did the models and animations.
        </p>
        <p style={{ color: DATA.textColor }}>
            It was a lot of fun researching the streets of Paris to find a good map design. The programming part went
            smoothly and I am proud of how good the game feels after only investing 2 days into it.
        </p>
        <p style={{ color: DATA.textColor }}>
            From this game I found that a simple, but focused design can easily make a fun game. From time to time I
            come back to play it and I enjoy it every time.
        </p>
    </div>
}

function AttackOnBastille() {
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

export default AttackOnBastille;