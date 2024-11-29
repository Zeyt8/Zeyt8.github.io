import Carousel from 'react-bootstrap/Carousel';
import { useState, useEffect } from 'react';
import { Modal } from 'react-bootstrap';
import classes from './MediaGallery.module.css';

function MyCarousel({ folderPath, onClick, defaultActiveIndex }) {
    const [mediaData, setMediaData] = useState([]);

    useEffect(() => {
        const loadMedia = async () => {
            const response = await fetch(`${folderPath}/media.json`);
            const files = await response.json();
            const media = files.map(file => {
                const ext = file.split('.').pop().toLowerCase();
                const isVideo = ['mp4', 'webm', 'ogg'].includes(ext);
                return {
                    url: `${folderPath}/${file}`,
                    video: isVideo
                };
            });
            setMediaData(media);
        };

        loadMedia();
    }, [folderPath]);

    return (
        <Carousel interval={3000} pause='hover' defaultActiveIndex={defaultActiveIndex}>
            {mediaData.map((item, index) => (
                <Carousel.Item key={index} onClick={() => onClick(index)}>
                    {item.video ? (
                        <video autoPlay loop muted className={classes.carouselImage}>
                            <source src={item.url} type={`video/${item.url.split('.').pop()}`} />
                        </video>
                    ) : (
                        <img className={classes.carouselImage} src={item.url} />
                    )}
                </Carousel.Item>
            ))}
        </Carousel>
    );
}

function VerticallyCenteredModal(props) {
    return (
        <Modal show={props.show} onHide={props.onHide} size="xl" dialogClassName={classes.modalBorder} centered>
            <Modal.Body className={classes.border}>
                <MyCarousel folderPath={props.folderPath} defaultActiveIndex={props.defaultActiveIndex} />
            </Modal.Body>
        </Modal>
    );
}

function MediaGallery(props) {
    const [modalShow, setModalActive] = useState(false);
    const [modalIndex, setModalIndex] = useState(0);

    function openModal(index) {
        setModalIndex(index);
        setModalActive(true);
    }

    function closeModal() {
        setModalActive(false);
    }

    return (
        <div>
            <MyCarousel folderPath={props.folderPath} onClick={openModal} />
            <VerticallyCenteredModal show={modalShow} onHide={closeModal} folderPath={props.folderPath} defaultActiveIndex={modalIndex} />
        </div>
    );
}

export default MediaGallery;