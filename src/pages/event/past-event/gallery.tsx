import { useState } from "react";
import { Lightbox } from "../../../components";
import GalleryImg1 from "../../../assets/img/Facilities.jpg"
import GalleryImg2 from "../../../assets/img/about-memebers-cover.jpg"
import GalleryImg3 from "../../../assets/img/event-card-cover.jpg"
import GalleryImg4 from "../../../assets/img/event-cover.jpg"
import GalleryImg5 from "../../../assets/img/about-who-we-are-cover.jpg"
import GalleryImg6 from "../../../assets/img/research-collaborate.jpg"
import GalleryImg7 from "../../../assets/img/event-card-cover.jpg"
import GalleryImg8 from "../../../assets/img/Facilities.jpg"
import GalleryImg9 from "../../../assets/img/about-memebers-cover.jpg"

const images = [
  GalleryImg1,
  GalleryImg2,
  GalleryImg3,
  GalleryImg4,
  GalleryImg5,
  GalleryImg6,
  GalleryImg7,
  GalleryImg8,
  GalleryImg9,
];

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Gallery ${index + 1}`}
            className="h-48 w-full cursor-pointer rounded-lg object-cover"
            onClick={() => openLightbox(index)}
          />
        ))}
      </div>

      <Lightbox
        images={images}
        currentIndex={currentIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </>
  );
}