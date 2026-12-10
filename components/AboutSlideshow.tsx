"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Icon from "./Icon";

const photos = [
  { src: "/images/BCmodel.jpg", alt: "Model mekanik shumëngjyrësh i programit Brick Challenge" },
  { src: "/images/BBmodel.png", alt: "Model i programit Big Builders" },
  { src: "/images/APmodel.jpg", alt: "Model i programit AlgoPlay" },
];

export default function AboutSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="about-art">
      {photos.map((photo, index) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          aria-hidden={index !== activeIndex}
          className={index === activeIndex ? "about-slide active" : "about-slide"}
          fill
          sizes="(max-width: 760px) 100vw, 45vw"
        />
      ))}
      <span>STEM <Icon name="spark" /></span>
    </div>
  );
}
