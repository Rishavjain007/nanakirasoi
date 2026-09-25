import React, { useEffect, useState } from "react";
import { X, ArrowLeft, ArrowRight, Calendar, MapPin } from "lucide-react";

import { galleryAlbums } from "../data/mock";

const Gallery = () => {
  // Selected album
  const [selectedAlbum, setSelectedAlbum] = useState(null);

  // Selected photo
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Photo index
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Album pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Number of albums per page
  const albumsPerPage = 6;

  // ==============================
  // ALBUM PAGINATION
  // ==============================

  const totalPages = Math.ceil(galleryAlbums.length / albumsPerPage);

  const startIndex = (currentPage - 1) * albumsPerPage;

  const currentAlbums = galleryAlbums.slice(
    startIndex,
    startIndex + albumsPerPage,
  );

  // ==============================
  // OPEN ALBUM
  // ==============================

  const openAlbum = (album) => {
    setSelectedAlbum(album);
    setSelectedPhoto(null);
    setCurrentPhotoIndex(0);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==============================
  // BACK TO ALBUMS
  // ==============================

  const backToAlbums = () => {
    setSelectedAlbum(null);
    setSelectedPhoto(null);
    setCurrentPhotoIndex(0);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==============================
  // OPEN PHOTO
  // ==============================

  const openPhoto = (photo, index) => {
    setSelectedPhoto(photo);
    setCurrentPhotoIndex(index);
  };

  // ==============================
  // NEXT PHOTO
  // ==============================

  const handleNextPhoto = () => {
    if (!selectedAlbum) return;

    const photos = selectedAlbum.photos;

    const nextIndex = (currentPhotoIndex + 1) % photos.length;

    setCurrentPhotoIndex(nextIndex);
    setSelectedPhoto(photos[nextIndex]);
  };

  // ==============================
  // PREVIOUS PHOTO
  // ==============================

  const handlePrevPhoto = () => {
    if (!selectedAlbum) return;

    const photos = selectedAlbum.photos;

    const prevIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;

    setCurrentPhotoIndex(prevIndex);
    setSelectedPhoto(photos[prevIndex]);
  };

  // ==============================
  // KEYBOARD
  // ==============================

  useEffect(() => {
    const handleKeyboard = (event) => {
      if (!selectedPhoto) return;

      if (event.key === "ArrowRight") {
        handleNextPhoto();
      }

      if (event.key === "ArrowLeft") {
        handlePrevPhoto();
      }

      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [selectedPhoto, currentPhotoIndex, selectedAlbum]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 pt-20">
      {/* =====================================================
          ALBUM LIST
      ====================================================== */}

      {!selectedAlbum && (
        <>
          {/* HERO */}
          <section className="py-16 md:py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
                Snapshots of Our Journey
              </h1>

              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Explore our food drives, one album at a time, and see how your
                support helps us serve fresh meals with dignity.
              </p>
            </div>
          </section>

          {/* ALBUMS */}
          <section className="pb-16 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentAlbums.map((album, index) => (
                  <div
                    key={album.id}
                    className="
                      group
                      bg-white
                      rounded-2xl
                      overflow-hidden
                      border
                      border-gray-200
                      shadow-sm
                      hover:shadow-xl
                      hover:-translate-y-1
                      transition-all
                      duration-300
                    "
                  >
                    {/* COVER IMAGE */}
                    <div className="relative h-64 overflow-hidden bg-gray-100">
                      <img
                        src={album.cover}
                        alt={album.title}
                        className="
                          w-full
                          h-full
                          object-cover
                          group-hover:scale-105
                          transition-transform
                          duration-500
                        "
                      />

                      {/* NEWEST BADGE */}
                      {currentPage === 1 && index === 0 && (
                        <div
                          className="
                              absolute
                              top-4
                              left-4
                              px-3
                              py-1.5
                              rounded-lg
                              bg-orange-500
                              text-white
                              text-sm
                              font-semibold
                              shadow
                            "
                        >
                          Newest
                        </div>
                      )}

                      {/* PHOTO COUNT */}
                      <div
                        className="
                          absolute
                          bottom-4
                          right-4
                          bg-black/60
                          backdrop-blur-sm
                          text-white
                          px-3
                          py-1.5
                          rounded-lg
                          text-sm
                        "
                      >
                        {album.photos.length} Photos
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-5">
                      <h2 className="text-xl font-bold text-gray-900 mb-2">
                        {album.title}
                      </h2>

                      <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={15} />
                          <span>{album.date}</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <MapPin size={15} />
                          <span>{album.location}</span>
                        </div>
                      </div>

                      {/* VIEW ALBUM */}
                      <button
                        onClick={() => openAlbum(album)}
                        className="
                          flex
                          items-center
                          gap-2
                          text-orange-600
                          font-semibold
                          hover:text-orange-700
                          transition
                        "
                      >
                        View album
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* =====================================================
                  ALBUM PAGINATION
              ====================================================== */}

              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: totalPages }, (_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentPage(index + 1);

                        window.scrollTo({
                          top: 400,
                          behavior: "smooth",
                        });
                      }}
                      className={`
                          min-w-10
                          h-10
                          px-3
                          rounded-lg
                          font-semibold
                          transition
                          ${
                            currentPage === index + 1
                              ? "bg-orange-600 text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-orange-100"
                          }
                        `}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* =====================================================
          SINGLE ALBUM
      ====================================================== */}

      {selectedAlbum && (
        <section className="py-10 md:py-16 px-4">
          <div className="max-w-7xl mx-auto">
            {/* BACK */}
            <button
              onClick={backToAlbums}
              className="
                flex
                items-center
                gap-2
                text-orange-600
                font-semibold
                mb-8
                hover:text-orange-700
                transition
              "
            >
              <ArrowLeft size={20} />
              Back to all albums
            </button>

            {/* ALBUM HEADER */}
            <div className="mb-10">
              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {selectedAlbum.title}
              </h1>

              {/* Date & Location */}
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-gray-500 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="shrink-0" />
                  <span>{selectedAlbum.date}</span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={18} className="shrink-0" />
                  <span>{selectedAlbum.location}</span>
                </div>
              </div>

              {/* Album Description */}
              <div className="max-w-4xl">
                <p className="text-base md:text-lg text-gray-600 leading-8 text-justify">
                  {selectedAlbum.description}
                </p>
              </div>
            </div>

            {/* =================================================
                ALBUM PHOTOS
            ================================================== */}

            {selectedAlbum.photos.length > 0 ? (
              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-3
                  gap-5
                "
              >
                {selectedAlbum.photos.map((photo, index) => (
                  <div
                    key={photo.id}
                    onClick={() => openPhoto(photo, index)}
                    className="
                        group
                        relative
                        aspect-square
                        overflow-hidden
                        rounded-2xl
                        bg-gray-100
                        cursor-pointer
                        shadow-sm
                        hover:shadow-xl
                      "
                  >
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="
                          w-full
                          h-full
                          object-cover
                          group-hover:scale-110
                          transition-transform
                          duration-500
                        "
                    />

                    {/* HOVER */}
                    <div
                      className="
                          absolute
                          inset-0
                          bg-black/50
                          opacity-0
                          group-hover:opacity-100
                          transition-opacity
                          duration-300
                          flex
                          items-end
                        "
                    >
                      <div className="p-5 text-white">
                        <h3 className="font-bold text-lg">{photo.title}</h3>

                        <p className="text-sm text-gray-200 mt-1">
                          {photo.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">
                  No photos available for this food drive.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* =====================================================
          PHOTO LIGHTBOX
      ====================================================== */}

      {selectedPhoto && selectedAlbum && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            bg-black/95
            flex
            items-center
            justify-center
            p-4
          "
          onClick={() => setSelectedPhoto(null)}
        >
          {/* CLOSE */}
          <button
            onClick={() => setSelectedPhoto(null)}
            className="
              absolute
              top-5
              right-5
              w-12
              h-12
              rounded-full
              bg-white/10
              hover:bg-white/20
              text-white
              flex
              items-center
              justify-center
              transition
              z-20
            "
          >
            <X size={25} />
          </button>

          {/* PREVIOUS */}
          {selectedAlbum.photos.length > 1 && (
            <button
              onClick={(event) => {
                event.stopPropagation();
                handlePrevPhoto();
              }}
              className="
                absolute
                left-3
                md:left-8
                top-1/2
                -translate-y-1/2
                w-12
                h-12
                rounded-full
                bg-white/10
                hover:bg-white/20
                text-white
                flex
                items-center
                justify-center
                transition
                z-20
              "
            >
              <ArrowLeft size={25} />
            </button>
          )}

          {/* IMAGE */}
          <div
            className="
              max-w-6xl
              w-full
              flex
              flex-col
              items-center
            "
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.title}
              className="
                max-h-[75vh]
                max-w-full
                object-contain
                rounded-xl
                shadow-2xl
              "
            />

            {/* INFO */}
            <div className="text-center text-white mt-5">
              <h2 className="text-xl md:text-2xl font-bold">
                {selectedPhoto.title}
              </h2>

              <p className="text-gray-300 mt-1">{selectedPhoto.description}</p>

              <p className="text-gray-400 text-sm mt-3">
                {currentPhotoIndex + 1} / {selectedAlbum.photos.length}
              </p>
            </div>
          </div>

          {/* NEXT */}
          {selectedAlbum.photos.length > 1 && (
            <button
              onClick={(event) => {
                event.stopPropagation();
                handleNextPhoto();
              }}
              className="
                absolute
                right-3
                md:right-8
                top-1/2
                -translate-y-1/2
                w-12
                h-12
                rounded-full
                bg-white/10
                hover:bg-white/20
                text-white
                flex
                items-center
                justify-center
                transition
                z-20
              "
            >
              <ArrowRight size={25} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Gallery;
