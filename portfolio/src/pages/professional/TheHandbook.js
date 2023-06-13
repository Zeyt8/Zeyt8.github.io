import ProjectPage from "../ProjectPage";

const DATA = {
    name: "The Handbook",
    bgColor: "#eeeeee",
    bgImage: "url('../img/The Handbook/header.png')",
    bgColor2: "#FFF6EA",
    bgColor3: "#BA9871",
    title: "The Handbook",
    titleColor: "#222222",
    textColor: "#222222",
    image: "../img/The Handbook/inline.png",
}
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            Welcome to an RPG with a big world to explore and stories to be discovered.
        </p>
        <p style={{ color: DATA.textColor }}>
            You play as the wizard Tim, that discovers The Handbook, a spellbook that was lost by another wizard.
            Unfortunately he loses it and it is up to you to find it back and it's previous owner.
            Following that development you arrive in a small town that is surrounded by danger.
        </p>
        <p style={{ color: DATA.textColor }}>
            The game offers classical RPG systems: leveling, quests, various enemies, an open world to explore.
        </p>
        <p style={{ color: DATA.textColor }}>
            A game that focuses on exploration, giving you ample rewards for finding characters and completing their quests.
            As you gain xp, you can improve your stats and unlock new abilities. Exploration is the means that will unlock the most powerfull upgrades.
        </p>
        <p style={{ color: DATA.textColor }}>
            The story follows a main story accompanied by NPCs that bring their side stories to you.
            The handcrafted world is sure to constantly bring you new stuff to do, from new enemies to new enviroments.
        </p>
        <p style={{ color: DATA.textColor }}>
            The art consist of 2D hand drawn cardboard cutouts placed in a 3D world.
        </p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            My biggest project yet. It is a video game that started as a game for Global Game Jam 2021.
            The theme was "Lost and found". I had the role of a programmer and the only artist and sound manager.
        </p>
        <p style={{ color: DATA.textColor }}>
            Due to a missunderstanding we were only 2 people in the team, both programmers.
            We came up with the basic ideea for the game quickly.
            I thought of choosing cardboard cutouts as our arstyle since that would let me draw the art even though I do not have much exeprience in drawing.
        </p>
        <p style={{ color: DATA.textColor }}>
            The game jam took 5 days during which we worked day and night, getting about 4 hours of sleep everyday, just to get by.
            During the game jam we managed to do the dialogue system, the spells and the first area, much more than we imagined.
        </p>
        <p style={{ color: DATA.textColor }}>
            We overwhelmingly won the popular vote at the end of the event and after receiving positive feedback from the other participants we decided to make a fully-fledged game.
        </p>
        <p style={{ color: DATA.textColor }}>
            In the following months, I worked on this project along with my colleague most of the day, eventually releasing it in June of that year.
        </p>
        <p style={{ color: DATA.textColor }}>
            From this project, I gained experience in drawing, sprite integration and layer management, QA, sound manipulation and save/load systems.
            We integrated the steam interface and achievement API in the game.
        </p>
    </div>
}

function TheHandbook() {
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
            image={DATA.image}
            about={TEXT_DATA.about}
            development={TEXT_DATA.development} />
    );
}

export default TheHandbook;
