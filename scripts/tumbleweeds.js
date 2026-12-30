const canvas = document.querySelector(".tumbleweeds");
const context = canvas.getContext("2d");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const companionFlights = [];
const weeds = [];
const fragments = [];
const pointer = { x: Infinity, y: Infinity };
const random = (min, max) => min + Math.random() * (max - min);
const twigColors = ["#684129", "#865531", "#ad7744", "#d1a16a"];
const perches = [
  { x: 848, y: 409, size: 0.74, facing: -1 },
  { x: 802, y: 447, size: 0.52, facing: 1 },
  { x: 246, y: 329, size: 0.88, facing: 1 },
  { x: 1473, y: 211, size: 0.77, facing: -1 },
  { x: 1347, y: 203, size: 0.97, facing: 1 },
];
const backgroundSize = { width: 1659, height: 948 };
const perchFlights = new Map();
const perchFlightDuration = 2.2;
let perchFlightIn;
let hoveredPerch = -1;
let perchScale;
let perchOffsetX;
let perchOffsetY;
// Flying Vulture Silhouette, CC0: https://freesvg.org/flying-vulture-silhouette
const vultureImage = new Image();
vultureImage.src = "assets/vulture.png";
let width;
let height;
let frame;
let lastTime;
let spawnIn;
let flight;
let wingPhase;
let wingSpeed;
let wingFlex;
let vultureBank;
let escapeCooldown;
let birdPosition;
let fallenBird;

function nextFlight(previous) {
  const fromX = previous?.toX ?? 0.14;
  const fromY = previous?.toY ?? 0.17;

  if (fromX > 1) {
    return { fromX, fromY: random(0.1, 0.23), toX: random(0.54, 0.76),
      toY: random(0.1, 0.23), duration: random(6, 10), heading: -1, elapsed: 0 };
  }

  if (previous?.heading === 1 && Math.random() < 0.22) {
    return { fromX, fromY, toX: 1.08, toY: random(0.09, 0.2),
      duration: random(6, 10), heading: 1, elapsed: 0 };
  }

  if (previous && !previous.orbit && fromX > 0.23 && fromX < 0.77 && Math.random() < 0.68) {
    return { fromX, fromY, toX: fromX, toY: fromY, orbit: random(0.055, 0.1),
      duration: random(5, 8), heading: previous.heading, elapsed: 0 };
  }

  const heading = fromX < 0.43 ? 1 : -1;
  return { fromX, fromY, toX: heading === 1 ? random(0.58, 0.84) : random(0.14, 0.46),
    toY: random(0.09, 0.24), duration: random(7, 14), heading, elapsed: 0 };
}

function shortEvasion(x, y, direction) {
  const dx = Math.min(width * 0.12, random(48, 78)) / Math.max(1, width);
  const dy = Math.min(height * 0.04, random(16, 28)) / Math.max(1, height);
  return {
    fromX: x, fromY: y,
    toX: Math.max(0.02, Math.min(0.98, x + direction * dx)),
    toY: Math.max(0.06, Math.min(0.28, y + (y < 0.15 ? dy : -dy))),
    duration: 1.8, heading: direction, elapsed: 0, evading: true,
  };
}

function drawVulture(step) {
  if (fallenBird) {
    fallenBird.elapsed += step;
    const { x, y, elapsed } = fallenBird;
    const drop = y + 33 * elapsed + 250 * elapsed ** 2;
    if (drop > height + 30) {
      fallenBird = undefined;
      flight = nextFlight({ toX: 1.08 });
      escapeCooldown = 1;
    } else {
      paintVulture(x + elapsed * 23, drop, elapsed * 3.5, 1, 0);
    }
    return;
  }

  flight.elapsed += step * (flight.evading ? 1 : 0.56);
  escapeCooldown = Math.max(0, escapeCooldown - step);
  if (flight.elapsed >= flight.duration) {
    const remaining = flight.elapsed - flight.duration;
    flight = nextFlight(flight);
    flight.elapsed = remaining;
  }

  const { fromX, fromY, toX, toY, orbit, heading } = flight;
  const progress = flight.elapsed / flight.duration;
  const smoothProgress = progress * progress * (3 - 2 * progress);
  const easedProgress = progress * 0.28 + smoothProgress * 0.72;
  const turn = easedProgress * Math.PI * 2;
  const glide = Math.sin(progress * Math.PI);
  const travel = flight.evading ? progress + 0.04 * glide : easedProgress;
  const x = orbit
    ? fromX + Math.sin(turn) * orbit * heading
    : fromX + (toX - fromX) * travel;
  const y = orbit
    ? fromY + (1 - Math.cos(turn)) * 0.027
    : fromY + (toY - fromY) * travel - glide ** 2 * (flight.evading ? 0.008 : 0.023);
  const bank = orbit ? Math.cos(turn) * heading : heading * (flight.evading ? 0.95 : 0.42);
  if (!vultureImage.naturalWidth) return;

  birdPosition = { x: x * width, y: y * height };
  if (escapeCooldown === 0 && x > 0 && x < 1
      && Math.hypot(pointer.x - x * width, pointer.y - y * height) < vultureSize() / 2 + 14) {
    const escapeDirection = x > 0.78 ? -1 : x < 0.22 ? 1 : pointer.x > x * width ? -1 : 1;
    flight = shortEvasion(x, y, escapeDirection);
    escapeCooldown = 2.4;
  }

  const response = 1 - Math.exp(-5 * step);
  vultureBank += (bank - vultureBank) * response;
  wingSpeed += ((flight.evading ? 18 : 8) - wingSpeed) * response;
  wingFlex += ((flight.evading ? 0.97 : 0.64) - wingFlex) * response;
  wingPhase += step * wingSpeed;
  const flap = Math.sin(wingPhase) * wingFlex;
  paintVulture(birdPosition.x, birdPosition.y, vultureBank * 0.24,
    1 - Math.abs(vultureBank) * 0.12, flap);
}

function vultureSize() {
  return Math.min(42, Math.max(26, width * 0.031));
}

function paintVulture(x, y, angle, stretch, flap, size = vultureSize(), opacity = 0.67, slices = 24) {
  const imageHeight = size * (343 / 531);

  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.scale(stretch, 1);
  context.globalAlpha = opacity;
  for (let index = 0; index < slices; index++) {
    const start = index / slices;
    const distanceFromBody = Math.abs((index + 0.5) / slices - 0.48) * 2;
    const flex = flap * distanceFromBody ** 1.6 * imageHeight * 0.33;
    context.drawImage(vultureImage, 62 + 531 * start, 132, 531 / slices, 343,
      size * (start - 0.5), -imageHeight / 2 + flex, size / slices, imageHeight);
  }
  context.restore();
}

function drawCompanionBirds(step) {
  for (const bird of companionFlights) {
    if (bird.fallen) {
      bird.fallen.elapsed += step;
      const { x, y, elapsed } = bird.fallen;
      const drop = y + 33 * elapsed + 250 * elapsed ** 2;
      if (drop > height + 30) {
        bird.fallen = undefined;
        bird.flight = nextFlight({ toX: 1.08 });
        bird.cooldown = 1;
      } else if (vultureImage.naturalWidth) {
        paintVulture(x + elapsed * 23, drop, elapsed * 3.5, 1, 0, vultureSize() * bird.scale, bird.opacity, 10);
      }
      continue;
    }
    bird.flight.elapsed += step * (bird.flight.evading ? 1 : 0.56);
    bird.cooldown = Math.max(0, bird.cooldown - step);
    if (bird.flight.elapsed >= bird.flight.duration) {
      const remaining = bird.flight.elapsed - bird.flight.duration;
      bird.flight = nextFlight(bird.flight);
      bird.flight.elapsed = remaining;
    }
    const { fromX, fromY, toX, toY, orbit, heading, elapsed, duration } = bird.flight;
    const progress = elapsed / duration;
    const smooth = progress * progress * (3 - 2 * progress);
    const eased = progress * 0.28 + smooth * 0.72;
    const travel = bird.flight.evading ? progress + 0.04 * Math.sin(progress * Math.PI) : eased;
    const turn = eased * Math.PI * 2;
    const x = orbit ? fromX + Math.sin(turn) * orbit * heading : fromX + (toX - fromX) * travel;
    const y = orbit ? fromY + (1 - Math.cos(turn)) * 0.027
      : fromY + (toY - fromY) * travel - Math.sin(progress * Math.PI) ** 2 * (bird.flight.evading ? 0.008 : 0.023);
    bird.position = { x: x * width, y: y * height };
    if (bird.cooldown === 0 && x > 0 && x < 1
        && Math.hypot(pointer.x - bird.position.x, pointer.y - bird.position.y) < vultureSize() * bird.scale / 2 + 14) {
      const direction = x > 0.78 ? -1 : x < 0.22 ? 1 : pointer.x > bird.position.x ? -1 : 1;
      bird.flight = shortEvasion(x, y, direction);
      bird.cooldown = 2.4;
    }
    bird.phase += step * bird.speed * (bird.flight.evading ? 1.45 : 1);
    if (vultureImage.naturalWidth) {
      paintVulture(x * width, y * height, heading * (bird.flight.evading ? 0.32 : 0.1), 1,
        Math.sin(bird.phase) * (bird.flight.evading ? 0.95 : 0.64),
        vultureSize() * bird.scale, bird.opacity, 10);
    }
  }
}

function resize() {
  const bounds = canvas.getBoundingClientRect();
  const ratio = Math.min(devicePixelRatio, 2);
  width = bounds.width;
  height = bounds.height;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  // Match the background's cover scaling and its responsive horizontal crop.
  const positions = getComputedStyle(canvas.parentElement).backgroundPositionX.split(",");
  const positionX = parseFloat(positions[positions.length - 1]) / 100;
  perchScale = Math.max(width / backgroundSize.width, height / backgroundSize.height);
  perchOffsetX = (width - backgroundSize.width * perchScale) * positionX;
  perchOffsetY = (height - backgroundSize.height * perchScale) / 2;
  if (reducedMotion.matches) drawPerchedBirds(0);
}

function drawPerchedBirds(step) {
  perchFlightIn -= step;
  if (perchFlightIn <= 0) {
    const index = Math.floor(random(0, perches.length));
    if (!perchFlights.has(index)) perchFlights.set(index, 0);
    perchFlightIn = random(7, 14);
  }

  for (const [index, bird] of perches.entries()) {
    const elapsed = perchFlights.get(index);
    const progress = elapsed === undefined ? 0 : Math.min(1, (elapsed + step) / perchFlightDuration);
    if (progress === 1) perchFlights.delete(index);
    else if (elapsed !== undefined) perchFlights.set(index, elapsed + step);
    let x = perchOffsetX + bird.x * perchScale;
    let y = perchOffsetY + bird.y * perchScale;
    if (x < -25 || x > width + 25 || y < 0 || y > height) continue;
    const lift = Math.sin(Math.PI * progress);
    x += Math.sin(progress * Math.PI * 2) * 31 * perchScale;
    y -= lift * 41 * perchScale;

    context.save();
    context.translate(x, y);
    context.scale(bird.size * perchScale * bird.facing, bird.size * perchScale);
    context.fillStyle = "#403127";
    context.strokeStyle = "#403127";
    context.lineWidth = 1.35;
    if (progress === 0 || progress === 1) {
      context.beginPath();
      context.moveTo(-2, -4);
      context.lineTo(-2, 0);
      context.moveTo(1, -4);
      context.lineTo(1, 0);
      context.stroke();
    } else {
      const wing = Math.sin(progress * Math.PI * 16) * 5 * lift;
      context.beginPath();
      context.moveTo(-2, -7);
      context.quadraticCurveTo(-6, -14 - wing, -14, -10 - wing);
      context.quadraticCurveTo(-10, -5 - wing, -2, -5);
      context.quadraticCurveTo(5, -5 - wing, 12, -10 - wing);
      context.quadraticCurveTo(5, -13 - wing, -2, -7);
      context.fill();
    }
    context.beginPath();
    context.moveTo(-7, -7);
    context.lineTo(-13, -3);
    context.lineTo(-4, -4);
    context.fill();
    context.beginPath();
    context.ellipse(-2, -6.5, 7, 4, -0.27, 0, Math.PI * 2);
    context.ellipse(3, -11, 3.5, 3.5, 0, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.moveTo(5, -12);
    context.lineTo(10, -10.5);
    context.lineTo(5, -10);
    context.fill();
    context.restore();
  }
}

function makeWeed(visible = false) {
  const direction = visible || Math.random() < 0.7 ? 1 : -1;
  const distant = !visible && Math.random() < 0.6;
  const nearRadius = random(27, 39);
  const nearLane = random(0.83, 0.95);
  const startingLane = distant ? random(0.63, 0.77) : nearLane;
  return {
    direction,
    radius: distant ? nearRadius * 0.48 : nearRadius,
    nearRadius,
    x: visible ? width * 0.12 : distant
      ? width * random(0.32, 0.68)
      : direction > 0 ? -nearRadius : width + nearRadius,
    lane: startingLane,
    startingLane,
    nearLane,
    depth: distant ? 0 : 1,
    age: distant ? 0 : 1,
    speed: random(56, 92),
    velocity: 0,
    roll: 0,
    twigs: Array.from({ length: 34 }, (_, index) => ({
      start: random(0, Math.PI * 2),
      sweep: random(0.45, 2.8),
      reach: random(0.48, 1),
      bend: random(-0.75, 0.75),
      color: twigColors[index % twigColors.length],
    })),
  };
}

function weedY(weed) {
  return height * weed.lane - weed.radius - 5 * Math.abs(Math.sin(weed.roll * 0.8));
}

function drawWeed(weed, y) {
  const { radius, x } = weed;
  context.save();
  context.globalAlpha = Math.min(1, weed.age / 0.55) * (0.78 + 0.22 * weed.depth);
  context.translate(x, y);
  context.fillStyle = "rgb(49 31 17 / 28%)";
  context.beginPath();
  context.ellipse(1, height * weed.lane - y + 2, radius * 0.9, 3, 0, 0, Math.PI * 2);
  context.fill();
  context.rotate(weed.roll);
  context.lineCap = "round";
  context.lineWidth = 2.1;
  for (const { start, sweep, reach, bend, color } of weed.twigs) {
    const end = start + sweep;
    const tip = radius * reach;
    context.strokeStyle = color;
    context.beginPath();
    context.moveTo(Math.cos(start) * tip, Math.sin(start) * tip);
    context.quadraticCurveTo(
      Math.cos(start + bend) * radius * bend,
      Math.sin(start + bend) * radius * bend,
      Math.cos(end) * tip,
      Math.sin(end) * tip,
    );
    context.stroke();
  }
  context.restore();
}

function drawFragments(step) {
  for (let index = fragments.length - 1; index >= 0; index--) {
    const bit = fragments[index];
    bit.life -= step;
    if (bit.life <= 0) {
      fragments.splice(index, 1);
      continue;
    }

    bit.x += bit.vx * step;
    bit.y += bit.vy * step;
    bit.vy += 170 * step;
    bit.angle += bit.spin * step;
    context.save();
    context.translate(bit.x, bit.y);
    context.rotate(bit.angle);
    context.globalAlpha = 0.68 * bit.life / bit.duration;
    context.strokeStyle = bit.color;
    context.lineWidth = 1.4;
    context.beginPath();
    context.moveTo(-bit.size, 1);
    context.quadraticCurveTo(0, -2, bit.size, 0);
    context.stroke();
    context.restore();
  }
}

function tick(time) {
  const step = Math.min((time - (lastTime ?? time)) / 1000, 0.04);
  lastTime = time;
  context.clearRect(0, 0, width, height);
  drawPerchedBirds(step);
  drawVulture(step);
  drawCompanionBirds(step);
  spawnIn -= step;
  if (weeds.length < 2 && spawnIn <= 0) {
    weeds.push(makeWeed());
    spawnIn = random(3, 6);
  }

  for (let index = weeds.length - 1; index >= 0; index--) {
    const weed = weeds[index];
    const y = weedY(weed);
    const ahead = (pointer.x - weed.x) * weed.direction;
    const nearby = Math.abs(pointer.y - y) <= weed.radius + 20;
    const blocked = nearby && ahead >= 0 && ahead <= weed.radius + 56;
    const pushed = nearby && ahead < 0 && ahead >= -weed.radius - 70;
    const perspectiveSpeed = 0.65 + 0.35 * weed.depth;
    const targetSpeed = blocked ? 0 : weed.speed * perspectiveSpeed * (pushed ? 2.65 : 1);
    weed.velocity += (targetSpeed - weed.velocity) * (1 - Math.exp(-14 * step));
    if (blocked && weed.velocity < 2) weed.velocity = 0;
    const distance = weed.velocity * step * weed.direction;
    weed.x += distance;
    weed.roll += distance / (weed.radius * 0.83);
    weed.age += step;
    weed.depth = Math.min(1, weed.depth + Math.abs(distance) / (width * 0.38));
    weed.radius = weed.nearRadius * (0.48 + 0.52 * weed.depth);
    weed.lane = weed.startingLane + (weed.nearLane - weed.startingLane) * weed.depth;

    if (weed.x < -weed.radius * 2 || weed.x > width + weed.radius * 2) {
      weeds.splice(index, 1);
    } else {
      drawWeed(weed, weedY(weed));
    }
  }

  drawFragments(step);
  frame = requestAnimationFrame(tick);
}

function forgetPointer() {
  pointer.x = Infinity;
  pointer.y = Infinity;
  hoveredPerch = -1;
}

function updatePointer(event) {
  const bounds = canvas.getBoundingClientRect();
  pointer.x = event.clientX - bounds.left;
  pointer.y = event.clientY - bounds.top;
}

function perchAtPointer() {
  return perches.findIndex(bird => {
    const x = perchOffsetX + bird.x * perchScale;
    const y = perchOffsetY + (bird.y - 7 * bird.size) * perchScale;
    return Math.hypot(pointer.x - x, pointer.y - y) <= Math.max(23, 18 * bird.size * perchScale);
  });
}

document.addEventListener("pointermove", event => {
  if (event.pointerType === "mouse" && !event.target.closest(".links")) {
    updatePointer(event);
    const index = perchAtPointer();
    if (!reducedMotion.matches && index >= 0 && index !== hoveredPerch && !perchFlights.has(index)) {
      perchFlights.set(index, 0);
    }
    hoveredPerch = index;
  } else {
    forgetPointer();
  }
});
document.documentElement.addEventListener("pointerleave", forgetPointer);
window.addEventListener("blur", forgetPointer);

document.addEventListener("click", event => {
  if (reducedMotion.matches || event.detail === 0 || event.target.closest(".links")) return;
  updatePointer(event);
  const touch = event.pointerType === "touch" || matchMedia("(pointer: coarse)").matches;
  const birdHitRadius = size => Math.max(touch ? 38 : 29, size / 2 + (touch ? 22 : 15));
  const companion = companionFlights.find(bird => bird.position && !bird.fallen
    && Math.hypot(pointer.x - bird.position.x, pointer.y - bird.position.y) <= birdHitRadius(vultureSize() * bird.scale));
  if (companion) {
    companion.fallen = { ...companion.position, elapsed: 0 };
    companion.position = undefined;
    forgetPointer();
    return;
  }
  const perch = perchAtPointer();
  if (perch >= 0) {
    if (!perchFlights.has(perch)) perchFlights.set(perch, 0);
    forgetPointer();
    return;
  }
  if (birdPosition && Math.hypot(pointer.x - birdPosition.x, pointer.y - birdPosition.y) <= birdHitRadius(vultureSize())) {
    fallenBird = { ...birdPosition, elapsed: 0 };
    birdPosition = undefined;
    forgetPointer();
    return;
  }
  const index = weeds.findLastIndex(weed =>
    Math.hypot(pointer.x - weed.x, pointer.y - weedY(weed)) <= weed.radius + (touch ? 30 : 20),
  );
  forgetPointer();
  if (index === -1) return;

  const [weed] = weeds.splice(index, 1);
  const y = weedY(weed);
  for (const twig of weed.twigs) {
    const angle = random(0, Math.PI * 2);
    const speed = random(38, 136);
    const duration = random(0.35, 0.85);
    fragments.push({
      x: weed.x + Math.cos(angle) * weed.radius * 0.3,
      y: y + Math.sin(angle) * weed.radius * 0.3,
      vx: Math.cos(angle) * speed + weed.direction * 22,
      vy: Math.sin(angle) * speed - 40,
      angle,
      spin: random(-13, 13),
      size: random(2, 6),
      color: twig.color,
      life: duration,
      duration,
    });
  }
});

function syncMotion() {
  cancelAnimationFrame(frame);
  perchFlights.clear();
  perchFlightIn = 6;
  resize();
  weeds.length = 0;
  fragments.length = 0;
  lastTime = undefined;
  spawnIn = 2.5;
  flight = nextFlight();
  companionFlights.length = 0;
  companionFlights.push(
    { flight: { ...nextFlight({ toX: 0.78, toY: 0.1 }), elapsed: 2 }, scale: 0.77, opacity: 0.53, phase: 1, speed: 7, cooldown: 0 },
  );
  birdPosition = undefined;
  fallenBird = undefined;
  wingPhase = 0;
  wingSpeed = 8;
  wingFlex = 0.64;
  vultureBank = 0;
  escapeCooldown = 0;
  forgetPointer();
  if (!reducedMotion.matches) {
    weeds.push(makeWeed(true));
    frame = requestAnimationFrame(tick);
  }
}

if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
else { resize(); window.addEventListener("resize", resize); }
if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", syncMotion);
else reducedMotion.addListener(syncMotion);
syncMotion();
