import { Carousel } from "react-bootstrap";
import type { Design } from "../../types";
import { useState } from "react";
import "../../generalCss.css";

interface DesignComponentProp {
  design: Design;
}

const PHOTO_RATIO = "4 / 3";

const PhotoComponent = (designObj: DesignComponentProp) => {
  const design = designObj.design;
  const photos = design?.photoUrls ?? [];
  const hasManyPhotos = photos.length > 1;
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentImg = photos[currentIndex] ?? "https://placehold.co";

  return (
    <>
      {/* MOBILE: carosello, cosi' il titolo si vede subito invece di dover scorrere
          tutte le foto impilate. Frecce e contatore solo se le foto sono piu' di una */}
      <div className="d-md-none position-relative">
        <Carousel
          activeIndex={currentIndex}
          onSelect={(index) => setCurrentIndex(index)}
          interval={null}
          controls={hasManyPhotos}
          indicators={false}
          touch
        >
          {photos.map((photoURL, index) => (
            <Carousel.Item key={photoURL}>
              <img
                src={photoURL}
                alt={`${design.title} — photo ${index + 1}`}
                className="w-100 object-fit-cover rounded"
                style={{ aspectRatio: PHOTO_RATIO }}
              />
            </Carousel.Item>
          ))}
        </Carousel>
        {hasManyPhotos && (
          <span className="badge rounded-pill bg-dark bg-opacity-75 position-absolute top-0 end-0 m-2">
            {currentIndex + 1} / {photos.length}
          </span>
        )}
      </div>

      {/* DESKTOP: foto grande + miniature piccole sotto */}
      <div className="d-none d-md-block">
        <img
          src={currentImg}
          alt={design.title}
          className="w-100 object-fit-cover rounded"
          style={{ aspectRatio: PHOTO_RATIO }}
        />
        {hasManyPhotos && (
          <div className="d-flex flex-wrap justify-content-center gap-3 mt-3">
            {photos.map((photoURL, index) => (
              <button
                type="button"
                key={photoURL}
                // detail-thumb: dimensione, transizione e alone arancione della
                // miniatura selezionata (generalCss.css)
                className={`detail-thumb p-0 border-0 rounded ${index === currentIndex ? "is-selected" : ""}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Show photo ${index + 1}`}
              >
                <img
                  src={photoURL}
                  alt=""
                  className="w-100 h-100 object-fit-cover rounded"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
export default PhotoComponent;
