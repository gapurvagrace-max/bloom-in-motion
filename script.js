
const bouquet = document.getElementById("bouquet");
const message = document.getElementById("message");
const replay = document.getElementById("replay");

const flowers = [
    { x: 325, y: 105, color: "pink", size: 1.05 },
    { x: 230, y: 145, color: "purple", size: 0.95 },
    { x: 420, y: 145, color: "yellow", size: 0.95 },
    { x: 160, y: 205, color: "pink", size: 0.85 },
    { x: 270, y: 225, color: "yellow", size: 0.85 },
    { x: 370, y: 220, color: "purple", size: 0.9 },
    { x: 490, y: 205, color: "pink", size: 0.85 },
    { x: 205, y: 285, color: "yellow", size: 0.8 },
    { x: 310, y: 290, color: "pink", size: 0.85 },
    { x: 425, y: 285, color: "purple", size: 0.85 },
    { x: 260, y: 340, color: "purple", size: 0.72 },
    { x: 365, y: 340, color: "yellow", size: 0.72 }
];

const palettes = {
    pink: {
        petal: "#ed9cbd",
        light: "#ffd1df",
        dark: "#bd547f",
        center: "#f5c76b"
    },

    purple: {
        petal: "#a88bd8",
        light: "#ddc5ff",
        dark: "#7054a9",
        center: "#f4c77b"
    },

    yellow: {
        petal: "#f4ce72",
        light: "#fff0ad",
        dark: "#d69b3c",
        center: "#a96539"
    }
};

const svgNS = "http://www.w3.org/2000/svg";

function createSVG(tag, attributes = {}) {
    const element = document.createElementNS(svgNS, tag);

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });

    return element;
}

function makeFlower(flower, index) {
    const palette = palettes[flower.color];

    const group = createSVG("g", {
        class: "flower-head",
        transform: `translate(${flower.x} ${flower.y}) scale(${flower.size})`,
        style: `--delay: ${2.2 + index * 0.38}s`
    });

    // Outer petals
    for (let i = 0; i < 12; i++) {
        const petal = createSVG("ellipse", {
            cx: 0,
            cy: -21,
            rx: 10,
            ry: 25,
            fill: palette.petal,
            stroke: palette.dark,
            "stroke-width": 0.8,
            transform: `rotate(${i * 30})`
        });

        group.appendChild(petal);
    }

    // Inner petals
    for (let i = 0; i < 8; i++) {
        const petal = createSVG("ellipse", {
            cx: 0,
            cy: -12,
            rx: 7,
            ry: 17,
            fill: palette.light,
            opacity: 0.95,
            transform: `rotate(${i * 45 + 10})`
        });

        group.appendChild(petal);
    }

    // Flower centre
    const centre = createSVG("circle", {
        cx: 0,
        cy: 0,
        r: 10,
        fill: palette.center,
        stroke: "#a36c48",
        "stroke-width": 1
    });

    group.appendChild(centre);

    // Tiny details inside the centre
    for (let i = 0; i < 8; i++) {
        const dot = createSVG("circle", {
            cx: Math.cos(i * Math.PI / 4) * 5,
            cy: Math.sin(i * Math.PI / 4) * 5,
            r: 1.4,
            fill: "#fff0bb"
        });

        group.appendChild(dot);
    }

    return group;
}

function makeStem(flower, index) {
    const startX = 325 + (flower.x - 325) * 0.18;
    const startY = 435;

    const endX = flower.x;
    const endY = flower.y + 14;

    const curveX = (startX + endX) / 2;

    const path = createSVG("path", {
        d: `M ${startX} ${startY}
            C ${curveX - 25} ${startY - 100},
              ${curveX + 30} ${endY + 100},
              ${endX} ${endY}`,
        fill: "none",
        stroke: "#648b62",
        "stroke-width": 4,
        "stroke-linecap": "round",
        class: "stem",
        style: `--delay: ${0.15 + index * 0.12}s`
    });

    return path;
}

function makeLeaves(flower, index) {
    const group = createSVG("g", {
        class: "leaf-group",
        style: `--delay: ${1.1 + index * 0.1}s`
    });

    const startX = 325 + (flower.x - 325) * 0.18;
    const middleX = (startX + flower.x) / 2;
    const middleY = (435 + flower.y) / 2 + 35;

    const leftLeaf = createSVG("path", {
        d: `M ${middleX} ${middleY}
            Q ${middleX - 42} ${middleY - 48}
              ${middleX - 48} ${middleY - 12}
            Q ${middleX - 42} ${middleY + 8}
              ${middleX} ${middleY}`,
        fill: "#789b70",
        stroke: "#426a4c",
        "stroke-width": 1.2
    });

    const rightLeaf = createSVG("path", {
        d: `M ${middleX + 3} ${middleY + 28}
            Q ${middleX + 42} ${middleY - 10}
              ${middleX + 53} ${middleY + 20}
            Q ${middleX + 42} ${middleY + 45}
              ${middleX + 3} ${middleY + 28}`,
        fill: "#91ad7c",
        stroke: "#426a4c",
        "stroke-width": 1.2
    });

    group.appendChild(leftLeaf);
    group.appendChild(rightLeaf);

    return group;
}

function startAnimation() {
    document.getElementById("garden-art")?.remove();

    const svg = createSVG("svg", {
        id: "garden-art",
        viewBox: "0 0 650 490",
        preserveAspectRatio: "xMidYMid meet"
    });

    const stemLayer = createSVG("g");
    const leafLayer = createSVG("g");
    const flowerLayer = createSVG("g");

    flowers.forEach((flower, index) => {
        stemLayer.appendChild(makeStem(flower, index));
        leafLayer.appendChild(makeLeaves(flower, index));
        flowerLayer.appendChild(makeFlower(flower, index));
    });

    // Bouquet ribbon
    const ribbon = createSVG("g", {
        class: "ribbon"
    });

    ribbon.appendChild(createSVG("path", {
        d: "M 270 405 Q 325 425 380 405 L 390 430 Q 325 450 260 430 Z",
        fill: "#bd789e",
        stroke: "#e5a9c7",
        "stroke-width": 2
    }));

    ribbon.appendChild(createSVG("path", {
        d: "M 325 420 Q 290 385 278 410 Q 275 430 325 425 Q 375 385 385 410 Q 388 430 325 425",
        fill: "#d995b8",
        stroke: "#f0c2d6",
        "stroke-width": 2
    }));

    svg.appendChild(stemLayer);
    svg.appendChild(leafLayer);
    svg.appendChild(flowerLayer);
    svg.appendChild(ribbon);

    bouquet.appendChild(svg);

    // Animation captions
    message.textContent = "First, the stems begin to grow...";

    setTimeout(() => {
        message.textContent = "Little leaves reach for the light...";
    }, 1700);

    setTimeout(() => {
        message.textContent = "And slowly, the flowers awaken...";
    }, 3300);

    setTimeout(() => {
        message.textContent = "A little colour, a little magic.";
    }, 7200);

    setTimeout(() => {
        message.textContent = "Every flower has its own way of blooming. ♡";
    }, 9500);
}

const animationStyles = document.createElement("style");

animationStyles.textContent = `
#garden-art {
    width: 100%;
    height: 100%;
    overflow: visible;
}

.stem {
    stroke-dasharray: 600;
    stroke-dashoffset: 600;
    animation: growStem 2s ease forwards;
    animation-delay: var(--delay);
}

.leaf-group {
    opacity: 0;
    transform-box: fill-box;
    transform-origin: center;
    animation: growLeaves 1.2s ease forwards;
    animation-delay: var(--delay);
}

.flower-head {
    opacity: 0;
    transform-box: fill-box;
    transform-origin: center;
    animation:
        bloom 1.5s cubic-bezier(.2,.8,.2,1) forwards,
        sway 4s ease-in-out infinite;
    animation-delay: var(--delay), calc(var(--delay) + 1.5s);
}

.ribbon {
    opacity: 0;
    animation: ribbonAppear 1s ease forwards;
    animation-delay: 2.3s;
}

@keyframes growStem {
    to {
        stroke-dashoffset: 0;
    }
}

@keyframes growLeaves {
    from {
        opacity: 0;
        transform: scale(0);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes bloom {
    0% {
        opacity: 0;
        transform: scale(0);
    }
    65% {
        opacity: 1;
        transform: scale(1.15);
    }
    100% {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes sway {
    0%, 100% {
        rotate: -2deg;
    }
    50% {
        rotate: 2deg;
    }
}

@keyframes ribbonAppear {
    to {
        opacity: 1;
    }
}
`;

document.head.appendChild(animationStyles);

replay.addEventListener("click", startAnimation);

startAnimation();

