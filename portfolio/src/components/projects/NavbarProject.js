import { Navbar } from "react-bootstrap";
import { useState, useEffect } from "react";

function NavbarProject(props) {
	const [ barShow, setBarShow ] = useState(false);

	useEffect(() => {
		const handleScroll = (event) => {
			var top = window.scrollY;
    		if(top >= 100) {
				setBarShow(true);
    		}
    		else {
				setBarShow(false);
    		}
		};
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	return (
		<Navbar expand="lg" fixed="top" style={{ backgroundColor: (barShow ? props.bgColor : "") }} variant="dark" className="navbarScroll">
			<div className="container-fluid">
				<Navbar.Brand href="/">Home</Navbar.Brand>
				<Navbar.Toggle aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" />
			</div>
		</Navbar>
	);
}

export default NavbarProject;
