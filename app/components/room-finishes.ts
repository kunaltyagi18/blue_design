import { CanvasTexture, SRGBColorSpace } from "three";

// Keep the grain and the skyline identical on reload and when scrolling back.
function randomSequence() {
  let seed = 36;
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function surface(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext("2d")!);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function marble() {
  const random = randomSequence();
  const field = Float32Array.from({ length: 256 * 256 }, random);
  const sample = (x: number, y: number) => field[(x & 255) + ((y & 255) << 8)];
  function noise(x: number, y: number) {
    const i = Math.floor(x), j = Math.floor(y);
    const dx = x - i, dy = y - j;
    return (sample(i, j) * (1 - dx) + sample(i + 1, j) * dx) * (1 - dy)
      + (sample(i, j + 1) * (1 - dx) + sample(i + 1, j + 1) * dx) * dy;
  }
  return surface(1024, 768, ctx => {
    const pixels = ctx.createImageData(1024, 768);
    for (let y = 0; y < 768; y++) {
      for (let x = 0; x < 1024; x++) {
        const index = (x + y * 1024) * 4;
        let warp = 0;
        for (let f = 160; f >= 2; f /= 2) warp += (noise(x / f, y / f) - .5) * f ** .82;
        const vein = Math.abs(Math.sin((x + .82 * y + warp * 2.7) / 83));
        const shade = 221 + warp * .47 + random() * 8 - 84 * Math.exp(-vein * 55) - 26 * Math.exp(-vein * 8);
        pixels.data[index] = shade;
        pixels.data[index + 1] = shade - 8;
        pixels.data[index + 2] = shade - 19;
        pixels.data[index + 3] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
  });
}

export function rugWeave() {
  const random = randomSequence();
  return surface(768, 512, ctx => {
    ctx.fillStyle = "#c7baa8";
    ctx.fillRect(0, 0, 768, 512);
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.arc(i < 4 ? 570 : 104, i < 4 ? 68 : 461, 125 + (i % 4) * 46, 0, Math.PI * 2);
      ctx.strokeStyle = i % 2 ? "#9c8c78" : "#e0d4c6";
      ctx.lineWidth = i % 3 ? 2 : 22;
      ctx.stroke();
    }
    for (let i = 0; i < 65000; i++) {
      ctx.fillStyle = i % 2 ? "#ffeddc48" : "#45361f2b";
      ctx.fillRect(random() * 768, random() * 512, 3, 1);
    }
    for (const inset of [8, 13]) {
      ctx.strokeStyle = "#695b4e";
      ctx.lineWidth = 1;
      ctx.strokeRect(inset, inset, 768 - inset * 2, 512 - inset * 2);
    }
  });
}

export function skyline() {
  const random = randomSequence();
  return surface(1536, 768, ctx => {
    const sky = ctx.createLinearGradient(0, 0, 0, 768);
    sky.addColorStop(0, "#5375a6");
    sky.addColorStop(.45, "#b8d0df");
    sky.addColorStop(.64, "#ffe2bd");
    sky.addColorStop(1, "#998d95");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1536, 768);
    for (const [layer, color] of ["#a49ca2", "#727a8e", "#384762", "#1a263d"].entries()) {
      for (let x = 0; x < 1536;) {
        const w = Math.floor(24 + random() * 68);
        const y = Math.round(493 + layer * 60 - random() ** 3 * 172);
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, 768 - y);
        ctx.fillRect(x + w * .18, y - 9, w * .64, 14);
        ctx.fillStyle = "#142d492b";
        ctx.fillRect(x, y, w / 3, 768 - y);
        for (let a = x + 3; a < x + w - 5; a += 7) {
          for (let b = y + 6; b < 768; b += 9) {
            ctx.fillStyle = random() < .22 ? "#ffdfa6be" : "#d6e9ff23";
            ctx.fillRect(a, b, 4, 5);
          }
        }
        x += w + random() * 9;
      }
    }
  });
}

export function mountainPrint() {
  const random = randomSequence();
  return surface(768, 520, ctx => {
    ctx.fillStyle = "#eee2cc";
    ctx.fillRect(0, 0, 768, 520);
    ctx.fillStyle = "#cd8f46";
    ctx.beginPath();
    ctx.arc(486, 150, 98, 0, Math.PI * 2);
    ctx.fill();
    for (const [i, ink] of ["#ceb79f", "#887763", "#4b5960", "#233849", "#102030"].entries()) {
      ctx.beginPath();
      ctx.moveTo(0, 520);
      let ridge = 0;
      for (let x = 0; x <= 768; x++) {
        ridge = ridge * .984 + (random() - .5) * 3;
        const y = 181 + i * 60 + ridge + 72 * Math.sin(x / 132 + i * 2.6) + 13 * Math.cos(x / 41 + i);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(768, 520);
      ctx.fillStyle = ink;
      ctx.fill();
      ctx.strokeStyle = "#e1ae65";
      ctx.lineWidth = i % 2 ? 2 : 5;
      ctx.stroke();
    }
    for (let i = 0; i < 36000; i++) {
      ctx.fillStyle = i % 2 ? "#ffc78939" : "#38291826";
      ctx.fillRect(random() * 768, random() * 520, 1, 2);
    }
  });
}

export function hearth() {
  const random = randomSequence();
  return surface(1024, 160, ctx => {
    ctx.fillStyle = "#0d0b0a";
    ctx.fillRect(0, 0, 1024, 160);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 280; i++) {
      const x = 25 + random() * 974;
      const h = 18 + random() ** 3 * 98;
      const bend = 31 * Math.sin(x / 42);
      const flame = ctx.createLinearGradient(0, 151, 0, 151 - h);
      flame.addColorStop(0, "#ff911fa8");
      flame.addColorStop(.45, "#fa551954");
      flame.addColorStop(1, "#d93d1100");
      ctx.fillStyle = flame;
      ctx.beginPath();
      ctx.moveTo(x - 12, 151);
      ctx.quadraticCurveTo(x - 14 - bend, 151 - h / 2, x + bend, 151 - h);
      ctx.quadraticCurveTo(x + 14 - bend, 151 - h / 2, x + 12, 151);
      ctx.fill();
    }
  });
}

export function alcove() {
  return surface(256, 256, ctx => {
    const light = ctx.createRadialGradient(128, 0, 10, 128, 0, 248);
    light.addColorStop(0, "#ffdc94");
    light.addColorStop(.34, "#ad6531");
    light.addColorStop(.8, "#40261b");
    light.addColorStop(1, "#1d1413");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 256, 256);
  });
}
