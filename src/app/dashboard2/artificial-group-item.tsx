"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useState } from "react";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { Item } from "./type";
import { X, ZoomIn, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

function ArtificialGroupItem({ items }: { items: Item[] }) {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [zoomMode, setZoomMode] = useState<"zoom" | "compare">("zoom");

  const closeModal = () => setSelectedItem(null);

  const groups = items.map((item) => item.group);
  const uniqueGroups = [...new Set(groups)];

  return (
    <div className="relative border-b">
      {/* GRID */}
      <div className={selectedItem !== null ? "blur-sm" : ""}>
        {uniqueGroups.map((group) => (
          <div key={group}>
            <p className="px-4 font-semibold text-sm mt-4 text-primary flex justify-center items-center md:block">
              Group-{group}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 p-2 gap-4 -mt-2 border-b ">
              {items.map((item, index) => {
                if (item.group !== group) return null;

                return (
                  <Card
                    key={item.id}
                    onClick={() => {
                      setSelectedItem(index);
                      setCurrentIndex(index);
                    }}
                    className="cursor-pointer p-0 overflow-hidden rounded-none shadow-none border-none"
                  >
                    {/* IMAGE - FULL CARD TOP */}
                    <CardContent className="p-0 ">
                      <div className="relative w-full aspect-[1/0.960] md:aspect-[1/1.460]">
                        <Image
                          src={item.img}
                          alt={item.label}
                          fill
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </CardContent>

                    {/* NAME BELOW IMAGE */}
                    <div className="px-1 mt-2 pb-2">
                      <p className="uppercase text-sm text-center md:text-left">
                        {item.label}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* CAROUSEL MODAL */}
      {selectedItem !== null && (
        <div
          className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >
          <div className="relative w-full mx-auto">
            <Carousel
              className="w-full"
              opts={{ startIndex: selectedItem }}
              setApi={(api) => {
                if (!api) return;

                setCurrentIndex(api.selectedScrollSnap());

                api.on("select", () => {
                  setCurrentIndex(api.selectedScrollSnap());
                });
              }}
            >
              <CarouselContent>
                {items.map((item) => (
                  <CarouselItem
                    key={`${item.group}-${item.id}`}
                    className="flex items-center justify-center h-screen w-full"
                  >
                    <div className="flex flex-col">
                      {/* TOP BAR */}
                      <div className="flex justify-between items-end w-full">
                        <p className="text-secondary text-xs md:text-lg uppercase p-2">
                          {item.groupName}-{item.group}
                        </p>

                        <div className="flex items-center gap-1 md:gap-3 p-2">
                          <Button
                            size="icon-sm"
                            variant="ghost"
                            className="rounded-full"
                          >
                            <Image
                              src="./whatsapp.svg"
                              alt="whatsapp"
                              width={100}
                              height={100}
                              className="size-6 md:size-7"
                            />
                          </Button>

                          <Button
                            size="icon-sm"
                            variant="ghost"
                            className="rounded-full"
                          >
                            <Image
                              src="./url.svg"
                              alt="url"
                              width={100}
                              height={100}
                              className="size-6 md:size-7"
                            />
                          </Button>

                          <Button
                            size="icon-sm"
                            variant="secondary"
                            className="rounded-full shadow-none bg-secondary hover:bg-secondary/60"
                            onClick={() => {
                              setZoomImage(item.zoomImg);
                              setZoomMode("zoom");
                            }}
                          >
                            <ZoomIn className="size-5 md:size-6 text-primary" />
                          </Button>

                          <Button
                            size="icon-sm"
                            variant="secondary"
                            onClick={closeModal}
                            className="rounded-full shadow-none bg-secondary hover:bg-secondary/60"
                          >
                            <X className="size-5 md:size-6 text-primary" />
                          </Button>
                        </div>
                      </div>

                      {/* IMAGE */}
                      <div className="relative flex items-center justify-center w-full">
                        <Image
                          src={item.img}
                          alt={item.label}
                          width={3000}
                          height={2800}
                          className="w-full max-h-[85vh] md:aspect-video object-contain md:object-cover md:rounded-md"
                        />

                        <p className="absolute top-0 right-0 bg-secondary text-primary text-xs md:text-lg uppercase px-2 sm:px-3 py-1 sm:py-2 md:rounded-tr-md">
                          {item.label}
                        </p>

                        <div className="absolute top-0 left-0">
                          <Image
                            src="/kalingalogo.png"
                            alt="Kalinga Logo"
                            width={80}
                            height={80}
                            className="w-24 md:w-32 opacity-70 md:rounded-tl-md"
                          />
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="absolute -left-10 sm:left-2 md:left-2" />
              <CarouselNext className="absolute -right-10 sm:right-2 md:right-2" />
            </Carousel>
          </div>
        </div>
      )}

      {/* ZOOM IMAGE ONLY */}
      {zoomImage && selectedItem !== null && zoomMode === "zoom" && (
        <div
          className="fixed inset-0 bg-primary/95 z-60 flex items-center justify-center"
          onClick={() => setZoomImage(null)}
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <Button
              size="icon-sm"
              variant="secondary"
              className="absolute top-1 right-1 rounded-full z-50 bg-secondary hover:bg-secondary/60"
              onClick={() => setZoomImage(null)}
            >
              <X className="size-6 md:size-8 md:p-1 text-primary" />
            </Button>

            <Button
              size="icon-sm"
              variant="secondary"
              className="absolute top-1 right-10 rounded-full z-50 bg-secondary hover:bg-secondary/60"
              onClick={() => setZoomMode("compare")}
            >
              <Play className="size-5 md:size-6 text-primary" />
            </Button>

            <Image
              src={zoomImage}
              alt="Zoom Image"
              width={1200}
              height={800}
              priority
              className="object-contain w-[95vw] lg:max-w-4xl landscape:max-lg:w-[80vw]"
            />
          </div>
        </div>
      )}

      {/* COMPARE CARD */}
      {zoomImage && selectedItem !== null && zoomMode === "compare" && (
        <div
          className="fixed inset-0 bg-primary/95 z-60 flex justify-center items-center"
          onClick={() => setZoomImage(null)}
        >
          <Card
            className="relative p-4 md:p-6 gap-0 rounded-lg w-[90vw] md:landscape:max-w-[40vw] lg:landscape:max-w-[55vw] xl:landscape:max-w-[40vw] 2xl:landscape:max-w-[40vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-1 right-0 flex gap-1 p-1 z-50">
              <Button
                variant="secondary"
                className="size-6 md:size-8 rounded-full bg-secondary hover:bg-secondary/60"
                onClick={() => setZoomMode("zoom")}
              >
                <ZoomIn className="size-4 md:size-5 text-primary" />
              </Button>

              <Button
                variant="secondary"
                className="size-6 md:size-8 rounded-full bg-secondary hover:bg-secondary/60"
                onClick={() => setZoomImage(null)}
              >
                <X className="size-4 md:size-6 text-primary" />
              </Button>
            </div>

            <p className="text-xs md:text-[14px] -mt-2">Normal:</p>
            <Image
              src={items[currentIndex ?? selectedItem].img}
              alt={items[currentIndex ?? selectedItem].label}
              width={1200}
              height={1200}
              className="object-contain w-full rounded-md"
            />

            <p className="text-xs md:text-[14px]">Close Up:</p>
            <Image
              src={zoomImage}
              alt="Zoom Image"
              width={1200}
              height={1200}
              priority
              className="object-contain w-full rounded-md"
            />
          </Card>
        </div>
      )}
    </div>
  );
}

export default ArtificialGroupItem;
