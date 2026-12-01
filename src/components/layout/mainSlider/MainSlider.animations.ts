import gsap from "gsap";

type animateSlideParams = {
    slide: HTMLElement
}

export const animateSlide = ({ slide }: animateSlideParams) => {
    const image = slide.querySelector(".slide-image");
    const subtitle = slide.querySelector(".slide-subtitle");
    const title = slide.querySelector(".slide-title");
    const description = slide.querySelector(".slide-description");
    const buttons = slide.querySelectorAll(".slide-button");

    if (!image || !subtitle || !title || !description || buttons.length === 0) return;

    const timeLine = gsap.timeline();

    timeLine.fromTo(
        image,
        {
            x: -100,
            scale: 0.8,
            autoAlpha: 0,
        },
        {
            autoAlpha: 1,
            x: 0,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
        },
    );

    timeLine.fromTo(
        subtitle,
        {
            autoAlpha: 0,
            y: -40,
        },
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
        },
        "-=0.7",
    );
    timeLine.fromTo(
        title,
        {
            autoAlpha: 0,
            y: 50,
        },
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "back.out(1.5)",
        },
        "-=0.4",
    );

    timeLine.fromTo(
        description,
        {
            autoAlpha: 0,
            x: 50,
        },
        {
            autoAlpha: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
        },
        "-=0.4",
    );

    timeLine.fromTo(
        buttons,
        {
            autoAlpha: 0,
            y: 25,
        },
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
        },
        "-=0.3",
    );

    return timeLine;
}