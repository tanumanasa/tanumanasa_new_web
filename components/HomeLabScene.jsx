'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';

gsap.registerPlugin(ScrollTrigger);

const displayVertexShader = `
  out vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const displayFragmentShader = `
  precision highp float;
  in vec2 vUv;
  uniform float uTime;
  out vec4 outColor;

  void main() {
    float grid = step(0.94, fract(vUv.x * 26.0)) * 0.1;
    float signalY = 0.5 + 0.18 * sin(vUv.x * 13.0 - uTime * 0.55);
    float signal = exp(-abs(vUv.y - signalY) * 55.0);
    float scan = 0.035 * sin(vUv.y * 150.0 + uTime * 1.2);
    vec3 color = vec3(0.025, 0.036, 0.04) + grid;
    color += vec3(0.94, 0.57, 0.25) * signal * 0.8;
    color += vec3(0.12, 0.23, 0.2) * scan;
    outColor = vec4(color, 1.0);
  }
`;

function createPanelTextureMaterial() {
  return new THREE.MeshStandardMaterial({
    color: 0xa39b91,
    metalness: 0.62,
    roughness: 0.48,
  });
}

function addRack(group, centerX, centerZ, panelMaterial, displayMaterial, leds) {
  const shellMaterial = new THREE.MeshStandardMaterial({
    color: 0x504b4c,
    metalness: 0.58,
    roughness: 0.38,
  });
  const frameMaterial = new THREE.MeshStandardMaterial({
    color: 0x89817a,
    metalness: 0.72,
    roughness: 0.32,
  });
  const serverMaterial = new THREE.MeshStandardMaterial({
    color: 0x302d31,
    metalness: 0.35,
    roughness: 0.52,
  });
  const ledGreen = new THREE.MeshStandardMaterial({
    color: 0x7cac83,
    emissive: 0x3e9b55,
    emissiveIntensity: 1.4,
  });
  const ledGold = new THREE.MeshStandardMaterial({
    color: 0xd6aa65,
    emissive: 0x9b581f,
    emissiveIntensity: 1.1,
  });
  const rack = new THREE.Group();
  rack.position.set(centerX, 0, centerZ);
  group.add(rack);

  const shell = new THREE.Mesh(new THREE.BoxGeometry(1.56, 3.48, 0.84), shellMaterial);
  shell.position.z = -0.02;
  shell.castShadow = true;
  shell.receiveShadow = true;
  rack.add(shell);

  const backing = new THREE.Mesh(new THREE.BoxGeometry(1.38, 3.28, 0.06), serverMaterial);
  backing.position.z = 0.43;
  rack.add(backing);

  [-0.67, 0.67].forEach((x) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.055, 3.28, 0.08), frameMaterial);
    rail.position.set(x, 0, 0.48);
    rail.castShadow = true;
    rack.add(rail);
  });

  const rowCount = 10;
  for (let row = 0; row < rowCount; row += 1) {
    const y = 1.38 - row * 0.285;
    const unit = new THREE.Mesh(new THREE.BoxGeometry(1.27, 0.235, 0.43), serverMaterial);
    unit.position.set(0, y, 0.42);
    unit.castShadow = true;
    rack.add(unit);

    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.19, 0.174, 0.028), panelMaterial);
    panel.position.set(0, y, 0.65);
    rack.add(panel);

    [-0.58, 0.58].forEach((x) => {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.11, 0.035), frameMaterial);
      handle.position.set(x, y, 0.68);
      rack.add(handle);
    });

    const greenIndicator = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.012), ledGreen);
    greenIndicator.position.set(-0.43, y, 0.671);
    rack.add(greenIndicator);
    leds.push(ledGreen);

    if (row % 3 === 0) {
      const goldIndicator = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.012), ledGold);
      goldIndicator.position.set(-0.37, y, 0.671);
      rack.add(goldIndicator);
      leds.push(ledGold);
    }

    if (row === 4) {
      const display = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.073, 0.014), displayMaterial);
      display.position.set(0.2, y, 0.676);
      rack.add(display);
    }
  }

  const top = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.09, 0.92), frameMaterial);
  top.position.set(0, 1.78, -0.01);
  top.castShadow = true;
  rack.add(top);

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.16, 0.98), shellMaterial);
  base.position.set(0, -1.8, -0.01);
  base.castShadow = true;
  rack.add(base);

  return rack;
}

export default function HomeLabScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const page = document.querySelector('main#main');
    const hero = page?.querySelector('[data-hero-scene]');
    if (!host || !page) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollContext = gsap.context(() => {
      if (reducedMotion) return;

      page.querySelectorAll('[data-gsap-reveal]').forEach((element) => {
        gsap.fromTo(element, {
          autoAlpha: 0.35,
          y: 34,
          rotateX: 7,
        }, {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            end: 'top 62%',
            scrub: 0.7,
          },
        });
      });
    }, page);

    const canvas = host.querySelector('canvas');
    const webgl = canvas?.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });

    if (!canvas || !webgl) {
      console.warn('Homepage research-lab scene is unavailable because WebGL2 is not supported.');
      return () => scrollContext.revert();
    }

    const renderer = new THREE.WebGLRenderer({
      canvas,
      context: webgl,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0.22, 8.3);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.HemisphereLight(0xfff5e9, 0x51474a, 2.1));

    const keyLight = new THREE.DirectionalLight(0xffead1, 3.1);
    keyLight.position.set(-4, 6, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xd79ab1, 2.4, 9);
    fillLight.position.set(3.2, 1.4, 3.8);
    scene.add(fillLight);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 10),
      new THREE.MeshStandardMaterial({ color: 0xeee7df, roughness: 0.94, metalness: 0.02 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -1.88, 0);
    floor.receiveShadow = true;
    scene.add(floor);

    const equipment = new THREE.Group();
    scene.add(equipment);

    const panelMaterial = createPanelTextureMaterial();
    const displayMaterial = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: { uTime: { value: 0 } },
      vertexShader: displayVertexShader,
      fragmentShader: displayFragmentShader,
    });
    const leds = [];
    addRack(equipment, -0.78, -0.12, panelMaterial, displayMaterial, leds);
    addRack(equipment, 0.78, -0.38, panelMaterial, displayMaterial, leds);
    equipment.rotation.y = -0.09;
    equipment.rotation.x = -0.025;

    const textureLoader = new KTX2Loader()
      .setTranscoderPath('/basis/')
      .setWorkerLimit(2)
      .detectSupport(renderer);
    let panelTexture = null;
    let disposed = false;

    textureLoader.load(
      '/assets/server-perforation.ktx2',
      (texture) => {
        if (disposed) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(2, 1);
        texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        texture.needsUpdate = true;
        panelTexture = texture;
        panelMaterial.map = texture;
        panelMaterial.needsUpdate = true;
        if (reducedMotion) renderer.render(scene, camera);
      },
      undefined,
      (error) => console.error('Unable to load the KTX2 server-panel texture.', error),
    );

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    if (!reducedMotion && hero) {
      scrollContext.add(() => {
        gsap.to(equipment.rotation, {
          y: 0.12,
          x: -0.04,
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
        gsap.to(equipment.position, {
          y: -0.18,
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }

    let frameId;
    const render = (time) => {
      displayMaterial.uniforms.uTime.value = reducedMotion ? 0 : time * 0.001;
      renderer.render(scene, camera);
      if (!reducedMotion) frameId = window.requestAnimationFrame(render);
    };
    render(0);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      scrollContext.revert();
      textureLoader.dispose();
      panelTexture?.dispose();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <figure className="tm-home-webgl" ref={hostRef} aria-label="Three-dimensional research lab server racks">
      <canvas aria-hidden="true" />
      <figcaption className="tm-home-lab-caption">
        <span>MODEL TRAINING ENVIRONMENT</span>
        <strong>Antariksha.ai</strong>
        <span>FOUNDATION MODELS · INDIAN LANGUAGES</span>
      </figcaption>
    </figure>
  );
}
