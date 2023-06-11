import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Chess++",
    bgColor: "#eeeeee",
    bgImage: "url('../img/Chess++/header.png')",
    bgColor2: "#FFF6EA",
    bgColor3: "#BA9871",
    title: "Chess++",
    titleColor: "#222222",
    textColor: "#222222",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/1505339?linkback=true"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/chess">Chess++ by Zeyt8</a></iframe>
}
const MEDIA = [
    {
        url: "../img/Chess++/1.png",
        video: false
    },
    {
        url: "../img/Chess++/2.png",
        video: false
    },
    {
        url: "../img/Chess++/3.png",
        video: false
    },
    {
        url: "../img/Chess++/4.png",
        video: false
    },
    {
        url: "../img/Chess++/5.png",
        video: false
    },
    {
        url: "../img/Chess++/6.png",
        video: false
    },
    {
        url: "../img/Chess++/7.png",
        video: false
    },
    {
        url: "../img/Chess++/8.png",
        video: false
    },
    {
        url: "../img/Chess++/9.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            The game is a variation of 3 man chess. Unlike the normal variant, you have more pieces and attacks don't
            instantly destroy enemy pieces.
        </p>
        <p style={{ color: DATA.textColor }}>
            Your army is the classic 16 pieces, 2 row configuration. You can choose any of the available pieces to add as
            long as your total score is low enough.
        </p>
        <p style={{ color: DATA.textColor }}>
            Units don't instantly take enemy pieces. Pieces have health and they dissapear when their health reaches 0. Most
            new pieces have abilities that interact with the new mechanics.
        </p>
        <p style={{ color: DATA.textColor }}>
            The first player that manages to destroy any king wins the game.
        </p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            This project was made as my first Unreal Engine 4 project. I worked solo on it to learn the engine and
            deepen my c++ coding skills. It is mainly coded in c++. It took about 2 weeks to make.
        </p>
        <p style={{ color: DATA.textColor }}>
            From this project I have accustomed myself with the Unreal Engine 4 workflow. I gained knowledge in how to
            make a saving system, parse player input, work with multiple coordinates systems.
        </p>
        <p style={{ color: DATA.textColor }}>
            The game is not 100% finished, but it is playable with the default pieces.
        </p>
    </div>
}

function ChessPP() {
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

export default ChessPP;