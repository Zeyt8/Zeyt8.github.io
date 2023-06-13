import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "NEET Rush",
    bgColor: "#eeeeee",
    bgImage: "url('../img/NEET Rush/header.png')",
    bgColor2: "#FFF6EA",
    bgColor3: "#BA9871",
    title: "Global Game Jam 2019",
    titleColor: "#222222",
    textColor: "#222222",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/1404209?linkback=true"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/neet-rush">NEET Rush by Zeyt8, TheDarkVoice</a></iframe>
}
const MEDIA = [
    {
        url: "../img/NEET Rush/1.png",
        video: false
    },
    {
        url: "../img/NEET Rush/2.png",
        video: false
    },
    {
        url: "../img/NEET Rush/3.png",
        video: false
    },
    {
        url: "../img/NEET Rush/4.png",
        video: false
    },
    {
        url: "../img/NEET Rush/5.png",
        video: false
    },
    {
        url: "../img/NEET Rush/6.png",
        video: false
    },
    {
        url: "../img/NEET Rush/7.png",
        video: false
    },
    {
        url: "../img/NEET Rush/8.png",
        video: false
    },
    {
        url: "../img/NEET Rush/9.png",
        video: false
    },
    {
        url: "../img/NEET Rush/10.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            You find yourself in the shoes of a social outcast, a man who sits all his day in front of the computer. All of
            a sudden it breaks.
		</p>
		<p style={{ color: DATA.textColor }}>
            You have to bring the PC to the repaird shop while avoiding people. If you stay close to them too much your
            anxiety will increase and you will return home. Fortunatelly there are bushes that you can hide into.
		</p>
        <p style={{ color: DATA.textColor }}>
            Try to bring your PC to repair to save your HOME.
		</p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            This project was part of the event "Global Game Jam 2019". The theme was "HOME". Our idea was that our
            character that stays in front of his computer all day, basically considers that his home.
        </p>
        <p style={{ color: DATA.textColor }}>
            It was the first time I participated in a game jam. To make things easy we decided to go for a 2D
            sidescroller. My first game jam was an eye opening experience for me and I gained a taste on what
            programming a game feels like.
        </p>
        <p style={{ color: DATA.textColor }}>
            In the night before the last day of the event we relised that even though the code was written we did no t
            have the art ready. Fortunately for us, there was another team full of artists that were missing a
            programmer, because he left the event.
        </p>
        <p style={{ color: DATA.textColor }}>
            We made a deal. 2 of them made art for us, while I coded their game. In that night I rewrote their entire
            game into Unity, as I was unfamiliar with their home made engine.
        </p>
        <p style={{ color: DATA.textColor }}>
            In the end both projects were finished on time.
        </p>
    </div>
}

function NeetRush() {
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

export default NeetRush;