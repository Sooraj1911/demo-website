import * as THREE from "three";

/**
 * Generates a procedural micro-perforated CNC grille bump texture
 * so anodized speaker surfaces catch studio rim light realistically.
 */
function createPerforationTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, size, size);

    const step = 12;
    for (let y = 0; y < size; y += step) {
      const offset = (Math.floor(y / step) % 2) * (step / 2);
      for (let x = 0; x < size; x += step) {
        ctx.beginPath();
        ctx.arc((x + offset) % size, y + step / 2, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = "#181818";
        ctx.fill();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 5);
  return texture;
}

/**
 * Generates a soft radial contact shadow texture for the studio floor.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      10,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(17, 17, 17, 0.36)");
    grad.addColorStop(0.45, "rgba(17, 17, 17, 0.14)");
    grad.addColorStop(1, "rgba(17, 17, 17, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  return new THREE.CanvasTexture(canvas);
}

export function buildProductGroup(
  productId: string,
  finishHex = "#18181A"
): { group: THREE.Group; dispose: () => void } {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const bodyColor = new THREE.Color(finishHex);
  const perfTex = track(createPerforationTexture());
  const shadowTex = track(createContactShadowTexture());

  const primaryMetal = track(
    new THREE.MeshPhysicalMaterial({
      color: bodyColor,
      metalness: 0.84,
      roughness: 0.28,
      clearcoat: 0.15,
      clearcoatRoughness: 0.4,
    })
  );

  const grilleMetal = track(
    new THREE.MeshStandardMaterial({
      color: bodyColor.clone().multiplyScalar(0.85),
      metalness: 0.78,
      roughness: 0.38,
      bumpMap: perfTex,
      bumpScale: 0.035,
    })
  );

  const champagneGold = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#B49B72"),
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.25,
    })
  );

  const darkCore = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0B0B0C"),
      metalness: 0.35,
      roughness: 0.65,
    })
  );

  const ledMat = track(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color("#D8BC8E"),
    })
  );

  if (productId === "kova-arc") {
    // KOVA ARC — Planar Magnetic Over-Ear Headphones
    const headband = new THREE.Mesh(
      track(new THREE.TorusGeometry(1.05, 0.075, 24, 64, Math.PI * 1.08)),
      primaryMetal
    );
    headband.rotation.z = -Math.PI * 0.04;
    headband.position.y = 0.25;
    group.add(headband);

    // Inner cushioned arch
    const cushion = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.97, 0.045, 16, 48, Math.PI * 0.86)),
      darkCore
    );
    cushion.rotation.z = Math.PI * 0.07;
    cushion.position.y = 0.25;
    group.add(cushion);

    [-1, 1].forEach((side) => {
      // Gold gimbal yoke
      const yoke = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 20)),
        champagneGold
      );
      yoke.position.set(side * 1.03, 0.05, 0);
      group.add(yoke);

      // Outer CNC Earcup shell
      const cup = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.46, 0.48, 0.2, 48)),
        primaryMetal
      );
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 0.94, -0.35, 0);
      group.add(cup);

      // Open-back perforated grille plate
      const grille = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.38, 0.38, 0.22, 48)),
        grilleMetal
      );
      grille.rotation.z = Math.PI / 2;
      grille.position.set(side * 0.95, -0.35, 0);
      group.add(grille);

      // Gold accent ring
      const ring = new THREE.Mesh(
        track(new THREE.TorusGeometry(0.4, 0.015, 16, 48)),
        champagneGold
      );
      ring.rotation.y = Math.PI / 2;
      ring.position.set(side * 1.055, -0.35, 0);
      group.add(ring);

      // Lambskin earpad torus
      const pad = new THREE.Mesh(
        track(new THREE.TorusGeometry(0.39, 0.11, 24, 48)),
        darkCore
      );
      pad.rotation.y = Math.PI / 2;
      pad.position.set(side * 0.8, -0.35, 0);
      group.add(pad);
    });
  } else if (productId === "kova-pulse") {
    // KOVA PULSE — Portable Titanium Acoustic Core
    const body = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.62, 0.62, 1.85, 64)),
      grilleMetal
    );
    group.add(body);

    const topCap = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.58, 0.62, 0.14, 64)),
      primaryMetal
    );
    topCap.position.y = 0.99;
    group.add(topCap);

    const bottomCap = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.62, 0.56, 0.14, 64)),
      primaryMetal
    );
    bottomCap.position.y = -0.99;
    group.add(bottomCap);

    const topRing = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.61, 0.018, 16, 64)),
      champagneGold
    );
    topRing.rotation.x = Math.PI / 2;
    topRing.position.y = 0.92;
    group.add(topRing);

    const passiveRadiator = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 48)),
      darkCore
    );
    passiveRadiator.position.y = 1.06;
    group.add(passiveRadiator);
  } else if (productId === "kova-dock") {
    // KOVA DOCK — Solid Billet Desktop DAC & Headphone Amplifier
    const chassis = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.2, 0.48, 1.5)),
      primaryMetal
    );
    group.add(chassis);

    // Top chamfered trim plate
    const topPlate = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.08, 0.04, 1.38)),
      grilleMetal
    );
    topPlate.position.y = 0.25;
    group.add(topPlate);

    // Front recessed OLED glass strip
    const display = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.85, 0.18, 0.03)),
      darkCore
    );
    display.position.set(-0.42, 0, 0.75);
    group.add(display);

    // Large diamond-knurled champagne gold volume wheel
    const wheel = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.22, 0.22, 0.24, 48)),
      champagneGold
    );
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(0.62, 0, 0.8);
    group.add(wheel);

    // 4.4mm balanced gold jack bezel
    const jack = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.055, 0.015, 16, 32)),
      champagneGold
    );
    jack.position.set(0.18, -0.02, 0.76);
    group.add(jack);

    // Machined feet
    [
      [-0.85, -0.27, 0.55],
      [0.85, -0.27, 0.55],
      [-0.85, -0.27, -0.55],
      [0.85, -0.27, -0.55],
    ].forEach(([x, y, z]) => {
      const foot = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.1, 0.11, 0.06, 24)),
        darkCore
      );
      foot.position.set(x, y, z);
      group.add(foot);
    });
  } else {
    // KOVA ONE (Default Flagship) — Monolithic 360° Architectural Speaker
    // Lower machined plinth
    const base = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.82, 0.76, 0.22, 64)),
      primaryMetal
    );
    base.position.y = -1.05;
    group.add(base);

    // Main perforated acoustic cylinder body
    const body = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.84, 0.84, 1.68, 72)),
      grilleMetal
    );
    body.position.y = -0.1;
    group.add(body);

    // Signature Champagne Gold rotary control ring
    const goldRing = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.865, 0.865, 0.11, 72)),
      champagneGold
    );
    goldRing.position.y = 0.78;
    group.add(goldRing);

    // Upper solid billet crown collar
    const topCrown = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.76, 0.85, 0.22, 72)),
      primaryMetal
    );
    topCrown.position.y = 0.94;
    group.add(topCrown);

    // Acoustic waveguide throat
    const waveguide = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.32, 0.52, 0.14, 48)),
      darkCore
    );
    waveguide.position.y = 1.03;
    group.add(waveguide);

    // Upward-firing Beryllium Dome Tweeter
    const tweeter = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.19, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2)),
      champagneGold
    );
    tweeter.position.y = 1.05;
    group.add(tweeter);

    // Subtle front status LED micro-dot
    const led = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.022, 16, 16)),
      ledMat
    );
    led.position.set(0, 0.78, 0.87);
    group.add(led);
  }

  // Soft studio contact shadow plane beneath the instrument
  const shadowGeo = track(new THREE.PlaneGeometry(3.4, 3.4));
  const shadowMat = track(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    })
  );
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = productId === "kova-dock" ? -0.32 : -1.18;
  group.add(shadowPlane);

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
  };

  return { group, dispose };
}
