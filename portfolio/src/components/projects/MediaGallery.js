import Carousel from 'react-bootstrap/Carousel';
import { useState } from 'react';
import { Modal } from 'react-bootstrap';

import classes from './MediaGallery.module.css';

function MyCarousel(props) {
    return (
        <Carousel defaultActiveIndex={props.defaultActiveIndex} onSelect={props.onSelect} interval={3000} pause='hover'>
            {props.data.map((item, index) => (
                <Carousel.Item>
                    {(item.video ? 
                        <video autoPlay loop muted className={"w-100 d-block " + classes.carouselImage}>
                            <source src={item.url} type="video/mp4" />
                        </video>
                        :
                        <img className={"w-100 d-block " + classes.carouselImage}
                            itemId={index + 1}
                            src={item.url}
                            alt='...'
                            onClick={props.onClick} />
                    )}
                </Carousel.Item>
            ))}
        </Carousel>
    );
}

function VerticallyCenteredModal(props) {
    return (
        <Modal {...props} size="xl" dialogClassName={classes.modalBorder} centered>
            <Modal.Body className={classes.border}>
                <MyCarousel data={props.carouselData} defaultActiveIndex={props.defaultActiveIndex} onSelect={props.handleSelect} />
            </Modal.Body>
        </Modal>
    );
}

function MediaGallery(props) {
    const [modalShow, setModalActive] = useState(false);
    const [modalIndex, setModalIndex] = useState(0);

    function openModal() {
        setModalActive(true);
    }

    function closeModal() {
        setModalActive(false);
    }

    const handleSelect = (selectedIndex) => {
        setModalIndex(selectedIndex);
    };

    return (
        <div>
            <div>
                <MyCarousel data={props.data} onClick={openModal} onSelect={handleSelect} />
            </div>
            <VerticallyCenteredModal show={modalShow} onHide={closeModal} carouselData={props.data} defaultActiveIndex={modalIndex} />
        </div>
    );
}

export default MediaGallery; 