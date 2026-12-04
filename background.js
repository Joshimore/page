(() => {
  const art = document.getElementById("ascii-art");
  if (!art) {
    return;
  }

  const COLUMNS = 80;
  const ROWS = 44;
  const CYCLE_MS = 20_000;
  const FRAME_COUNT = 200;
  const FRAME_INTERVAL_MS = CYCLE_MS / FRAME_COUNT;
  const HALF_SIZE = 20;
  const SAMPLE_STEP = 0.6;
  const SAMPLES_PER_EDGE = Math.ceil(2 * HALF_SIZE / SAMPLE_STEP);
  const CAMERA_DISTANCE = 100;
  const PROJECTION = 40;
  const depths = new Float64Array(COLUMNS * ROWS);
  const glyphs = new Array(COLUMNS * ROWS);

  function rotationAt(frameIndex) {
    
    
    const phase = 2 * Math.PI * frameIndex / FRAME_COUNT;
    const a = 0.48 + 5 * phase;
    const b = 0.37 + 5 * phase;
    const c = -0.15 + phase;
    const sinA = Math.sin(a);
    const cosA = Math.cos(a);
    const sinB = Math.sin(b);
    const cosB = Math.cos(b);
    const sinC = Math.sin(c);
    const cosC = Math.cos(c);

    return {
      x: [
        cosB * cosC,
        sinA * sinB * cosC + cosA * sinC,
        sinA * sinC - cosA * sinB * cosC,
      ],
      y: [
        -cosB * sinC,
        cosA * cosC - sinA * sinB * sinC,
        sinA * cosC + cosA * sinB * sinC,
      ],
      z: [sinB, -sinA * cosB, cosA * cosB],
    };
  }

  function dot(axis, x, y, z) {
    return axis[0] * x + axis[1] * y + axis[2] * z;
  }

  function rasterizePoint(rotation, x, y, z, glyph) {
    const inverseDepth = 1 / (dot(rotation.z, x, y, z) + CAMERA_DISTANCE);
    const scale = PROJECTION * inverseDepth;
    const column = Math.trunc(COLUMNS / 2 + 2 * scale * dot(rotation.x, x, y, z));
    const row = Math.trunc(ROWS / 2 + scale * dot(rotation.y, x, y, z));

    if (column < 0 || column >= COLUMNS || row < 0 || row >= ROWS) {
      return;
    }

    const index = row * COLUMNS + column;
    if (inverseDepth > depths[index]) {
      depths[index] = inverseDepth;
      glyphs[index] = glyph;
    }
  }

  function cubeFrame(frameIndex) {
    const rotation = rotationAt(frameIndex);
    depths.fill(0);
    glyphs.fill(" ");

    for (let sampleX = 0; sampleX < SAMPLES_PER_EDGE; sampleX += 1) {
      const x = -HALF_SIZE + sampleX * SAMPLE_STEP;

      for (let sampleY = 0; sampleY < SAMPLES_PER_EDGE; sampleY += 1) {
        const y = -HALF_SIZE + sampleY * SAMPLE_STEP;

        rasterizePoint(rotation, x, y, -HALF_SIZE, "@");
        rasterizePoint(rotation, HALF_SIZE, y, x, "$");
        rasterizePoint(rotation, -HALF_SIZE, y, -x, "~");
        rasterizePoint(rotation, -x, y, HALF_SIZE, "#");
        rasterizePoint(rotation, x, -HALF_SIZE, -y, ";");
        rasterizePoint(rotation, x, HALF_SIZE, y, "+");
      }
    }

    const grid = glyphs.join("");
    const lines = new Array(ROWS);
    for (let row = 0; row < ROWS; row += 1) {
      const start = row * COLUMNS;
      lines[row] = grid.slice(start, start + COLUMNS).trimEnd();
    }

    return lines.join("\n");
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let requestId = null;
  let lastRenderAt = null;
  let elapsedInCycle = 0;

  function animate(now) {
    lastRenderAt ??= now;
    const timeSinceRender = now - lastRenderAt;

    if (timeSinceRender >= FRAME_INTERVAL_MS) {
      elapsedInCycle = (elapsedInCycle + timeSinceRender) % CYCLE_MS;
      art.textContent = cubeFrame(Math.floor(elapsedInCycle / FRAME_INTERVAL_MS));
      lastRenderAt = now;
    }

    requestId = window.requestAnimationFrame(animate);
  }

  function syncAnimation() {
    const canAnimate = !document.hidden && !reducedMotion.matches;
    if (canAnimate && requestId === null) {
      requestId = window.requestAnimationFrame(animate);
    } else if (!canAnimate && requestId !== null) {
      window.cancelAnimationFrame(requestId);
      requestId = null;
      lastRenderAt = null;
    }
  }

  art.textContent = cubeFrame(0);
  document.addEventListener("visibilitychange", syncAnimation);
  reducedMotion.addEventListener("change", syncAnimation);
  syncAnimation();
})();
