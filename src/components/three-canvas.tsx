"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";

interface ThreeCanvasProps {
  isStarted: boolean;
  onSelectPanel: (panel: "about" | "services" | "projects" | "davlabs" | "contact" | "youtube" | "github" | "linkedin") => void;
  mode: "directory" | "channel";
}

class SoundManager {
  private ctx: AudioContext | null = null;
  private ambientOsc1: OscillatorNode | null = null;
  private ambientOsc2: OscillatorNode | null = null;
  private ambientGain: GainNode | null = null;
  private rainBuffer: AudioBuffer | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;

  constructor() {}

  private init() {
    if (this.ctx) return;
    if (typeof window === "undefined") return;
    const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    this.ctx = new AudioContextClass();
    
    const bufferSize = this.ctx.sampleRate * 2;
    this.rainBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.rainBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  public resume() {
    this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  public playClick() {
    this.resume();
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(1500, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.15);
    
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playZoomOut() {
    this.resume();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.6);

    filter.type = "lowpass";
    filter.Q.setValueAtTime(8, now);
    filter.frequency.setValueAtTime(1000, now);
    filter.frequency.exponentialRampToValueAtTime(100, now + 0.6);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.6);
  }

  public playZoomIn() {
    this.resume();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(60, now);
    osc.frequency.exponentialRampToValueAtTime(350, now + 0.5);

    filter.type = "bandpass";
    filter.Q.setValueAtTime(4, now);
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.exponentialRampToValueAtTime(2000, now + 0.5);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.5);
  }

  public playGlitch() {
    this.resume();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.setValueAtTime(1200, now + 0.04);
    osc.frequency.setValueAtTime(300, now + 0.08);
    osc.frequency.setValueAtTime(900, now + 0.12);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.setValueAtTime(0.04, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playSteamVent() {
    this.resume();
    if (!this.ctx || !this.rainBuffer) return;

    const now = this.ctx.currentTime;
    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = this.rainBuffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(3, now);
    filter.frequency.setValueAtTime(2500, now);
    filter.frequency.exponentialRampToValueAtTime(800, now + 0.8);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

    noiseSource.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noiseSource.start(now);
    noiseSource.stop(now + 0.8);
  }

  public startAmbientHum() {
    this.resume();
    if (!this.ctx) return;
    if (this.ambientOsc1) return;

    const now = this.ctx.currentTime;
    
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.0, now);
    this.ambientGain.gain.linearRampToValueAtTime(0.04, now + 1.0);

    this.ambientOsc1 = this.ctx.createOscillator();
    this.ambientOsc1.type = "sawtooth";
    this.ambientOsc1.frequency.setValueAtTime(55, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(110, now);

    this.ambientOsc2 = this.ctx.createOscillator();
    this.ambientOsc2.type = "triangle";
    this.ambientOsc2.frequency.setValueAtTime(55.5, now);

    this.ambientOsc1.connect(filter);
    this.ambientOsc2.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.ctx.destination);

    this.ambientOsc1.start(now);
    this.ambientOsc2.start(now);

    this.startRainNoise();
  }

  private startRainNoise() {
    if (!this.ctx || !this.rainBuffer || this.rainSource) return;
    const now = this.ctx.currentTime;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.setValueAtTime(0.0, now);
    this.rainGain.gain.linearRampToValueAtTime(0.03, now + 1.5);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(0.5, now);
    filter.frequency.setValueAtTime(1200, now);

    this.rainSource = this.ctx.createBufferSource();
    this.rainSource.buffer = this.rainBuffer;
    this.rainSource.loop = true;

    this.rainSource.connect(filter);
    filter.connect(this.rainGain);
    this.rainGain.connect(this.ctx.destination);

    this.rainSource.start(now);
  }

  public stopAmbientHum() {
    const now = this.ctx ? this.ctx.currentTime : 0;
    
    if (this.ambientGain && this.ctx) {
      const g = this.ambientGain;
      g.gain.cancelScheduledValues(now);
      g.gain.setValueAtTime(g.gain.value, now);
      g.gain.linearRampToValueAtTime(0.0, now + 0.5);
      setTimeout(() => {
        try {
          if (this.ambientOsc1) { this.ambientOsc1.stop(); this.ambientOsc1.disconnect(); this.ambientOsc1 = null; }
          if (this.ambientOsc2) { this.ambientOsc2.stop(); this.ambientOsc2.disconnect(); this.ambientOsc2 = null; }
          if (this.ambientGain) { this.ambientGain.disconnect(); this.ambientGain = null; }
        } catch {}
      }, 600);
    }

    if (this.rainGain && this.ctx) {
      const rg = this.rainGain;
      rg.gain.cancelScheduledValues(now);
      rg.gain.setValueAtTime(rg.gain.value, now);
      rg.gain.linearRampToValueAtTime(0.0, now + 0.5);
      setTimeout(() => {
        try {
          if (this.rainSource) { this.rainSource.stop(); this.rainSource.disconnect(); this.rainSource = null; }
          if (this.rainGain) { this.rainGain.disconnect(); this.rainGain = null; }
        } catch {}
      }, 600);
    }
  }
}

export default function ThreeCanvas({ isStarted, onSelectPanel, mode }: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isInside, setIsInside] = useState(false);
  
  const isStartedRef = useRef(isStarted);
  const onSelectPanelRef = useRef(onSelectPanel);
  const modeRef = useRef(mode);
  
  useEffect(() => {
    isStartedRef.current = isStarted;
  }, [isStarted]);

  useEffect(() => {
    onSelectPanelRef.current = onSelectPanel;
  }, [onSelectPanel]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;

    const sound = new SoundManager();
    if (isStartedRef.current) {
      sound.startAmbientHum();
    }

    let isMouseInside = false;

    // Track active resources to safely dispose on unmount
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometries.push(geo);
      return geo;
    };

    const trackMat = <T extends THREE.Material>(mat: T): T => {
      materials.push(mat);
      return mat;
    };

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      150
    );
    camera.position.z = 85;
    camera.position.y = 30;
    camera.position.x = 0;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    // LIGHTING SYSTEM
    // Soft night ambient fill
    const ambientLight = new THREE.AmbientLight("#0f172a", 1.8);
    scene.add(ambientLight);

    // Moonlight key light
    const directionalLight = new THREE.DirectionalLight("#60a5fa", 2.2);
    directionalLight.position.set(-8, 15, 6);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.bias = -0.0005;
    scene.add(directionalLight);

    // Coffee Stall warm point light
    const interiorLight = new THREE.PointLight("#f59e0b", 4.5, 12, 1.8);
    interiorLight.position.set(0.6, 0.4, 1.2);
    interiorLight.castShadow = true;
    scene.add(interiorLight);

    // Magenta sign neon light
    const signGlow = new THREE.PointLight("#ec4899", 3.0, 6, 2.0);
    signGlow.position.set(0.5, 2.0, 1.3);
    scene.add(signGlow);

    // Street lamp bulb light
    const streetLight = new THREE.PointLight("#ffffff", 3.5, 9, 2.0);
    streetLight.position.set(-4.5, 3.8, 3.2);
    streetLight.castShadow = true;
    scene.add(streetLight);

    // Raycast & click triggers
    const clickables: THREE.Object3D[] = [];
    const steamEmitters: { mesh: THREE.Mesh; startY: number }[] = [];

    // Floating cyber dust particles
    const count = 300;
    const particlesGeometry = trackGeo(new THREE.BufferGeometry());
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorBlue = new THREE.Color("#3b82f6");
    const colorPurple = new THREE.Color("#a855f7");
    const colorCyan = new THREE.Color("#06b6d4");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 50;
      positions[i3 + 1] = Math.random() * 20 - 5;
      positions[i3 + 2] = (Math.random() - 0.5) * 50;

      const mixRatio = Math.random();
      let color = new THREE.Color();
      if (mixRatio < 0.45) color = colorBlue;
      else if (mixRatio < 0.8) color = colorPurple;
      else color = colorCyan;

      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const createCircleTexture = () => {
      const textureCanvas = document.createElement("canvas");
      textureCanvas.width = 16;
      textureCanvas.height = 16;
      const ctx = textureCanvas.getContext("2d");
      if (ctx) {
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.3, "rgba(255, 255, 255, 0.8)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
      }
      return new THREE.CanvasTexture(textureCanvas);
    };

    const particleMaterial = trackMat(
      new THREE.PointsMaterial({
        size: 0.18,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        alphaMap: createCircleTexture(),
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );

    const particles = new THREE.Points(particlesGeometry, particleMaterial);
    scene.add(particles);

    // COFFEE SHOP DIORAMA ROOT GROUP
    const dioramaGroup = new THREE.Group();
    scene.add(dioramaGroup);

    // 1. Base Platform (Slate stone road)
    const baseGeo = trackGeo(new THREE.BoxGeometry(13.5, 0.4, 13.5));
    const baseMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#1e293b",
        roughness: 0.95,
        metalness: 0.1,
      })
    );
    const basePlate = new THREE.Mesh(baseGeo, baseMat);
    basePlate.position.y = -2;
    basePlate.receiveShadow = true;
    dioramaGroup.add(basePlate);

    // Platform Underlight Glow
    const borderGeo = trackGeo(new THREE.BoxGeometry(13.7, 0.05, 13.7));
    const borderMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#3b82f6",
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
      })
    );
    const borderGlow = new THREE.Mesh(borderGeo, borderMat);
    borderGlow.position.y = -1.98;
    dioramaGroup.add(borderGlow);

    // Floor Text projection flat stencil plane (dEEP mISTRY)
    const makeFloorTextTexture = () => {
      const textCanvas = document.createElement("canvas");
      textCanvas.width = 1024;
      textCanvas.height = 512;
      const ctx = textCanvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, 1024, 512);
        
        ctx.font = "bold 72px Courier New, monospace";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.shadowColor = "#3b82f6";
        ctx.shadowBlur = 24;
        ctx.fillText("dEEP mISTRY cREATION", 512, 160);
        
        ctx.shadowBlur = 0;
        ctx.font = "bold 40px Courier New, monospace";
        ctx.fillStyle = "#94a3b8";
        ctx.fillText("Full Stack & AI Builder", 512, 280);
        
        ctx.font = "bold 32px Courier New, monospace";
        ctx.fillStyle = "#475569";
        ctx.fillText("Portfolio // 2026", 512, 380);
      }
      return new THREE.CanvasTexture(textCanvas);
    };

    const floorTextGeo = trackGeo(new THREE.PlaneGeometry(6, 3));
    const floorTextMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: makeFloorTextTexture(),
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })
    );
    const floorText = new THREE.Mesh(floorTextGeo, floorTextMat);
    floorText.position.set(0.6, -1.78, 4.4); // flat in front of counter
    floorText.rotation.x = -Math.PI / 2;
    dioramaGroup.add(floorText);

    // 2. The Shop Counter
    const counterGeo = trackGeo(new THREE.BoxGeometry(6.2, 1.8, 2.2));
    const counterMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#5c2a07",
        roughness: 0.85,
        metalness: 0.05,
      })
    );
    const counterBase = new THREE.Mesh(counterGeo, counterMat);
    counterBase.position.set(0.5, -1.0, 0.5);
    counterBase.castShadow = true;
    counterBase.receiveShadow = true;
    dioramaGroup.add(counterBase);

    // Wood counter top slab
    const slabGeo = trackGeo(new THREE.BoxGeometry(6.4, 0.15, 2.6));
    const slabMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#9a3412",
        roughness: 0.7,
        metalness: 0.05,
      })
    );
    const slabTop = new THREE.Mesh(slabGeo, slabMat);
    slabTop.position.set(0.5, -0.05, 0.7);
    slabTop.castShadow = true;
    slabTop.receiveShadow = true;
    dioramaGroup.add(slabTop);

    slabTop.name = "counter";
    slabTop.userData = { panelId: "inside-shop" };
    clickables.push(slabTop);

    // 3. Back Wall Structure
    const wallGeo = trackGeo(new THREE.BoxGeometry(6.2, 4.8, 0.3));
    const wallMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#0f172a",
        roughness: 0.9,
        metalness: 0.15,
      })
    );
    const backWall = new THREE.Mesh(wallGeo, wallMat);
    backWall.position.set(0.5, 0.5, -0.6);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    dioramaGroup.add(backWall);

    // Side wall
    const sideWallGeo = trackGeo(new THREE.BoxGeometry(0.3, 4.8, 2.4));
    const sideWall = new THREE.Mesh(sideWallGeo, wallMat);
    sideWall.position.set(3.6, 0.5, 0.6);
    sideWall.castShadow = true;
    sideWall.receiveShadow = true;
    dioramaGroup.add(sideWall);

    // Pillars
    const pillarGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 8));
    const pillarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#3b1703",
        roughness: 0.9,
      })
    );
    
    const pillarL = new THREE.Mesh(pillarGeo, pillarMat);
    pillarL.position.set(-2.5, 0.1, 1.8);
    pillarL.castShadow = true;
    dioramaGroup.add(pillarL);

    const pillarR = new THREE.Mesh(pillarGeo, pillarMat);
    pillarR.position.set(3.5, 0.1, 1.8);
    pillarR.castShadow = true;
    dioramaGroup.add(pillarR);

    // 4. Slanted Roof
    const roofGeo = trackGeo(new THREE.BoxGeometry(6.8, 0.25, 3.2));
    const roofMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#3b0764",
        roughness: 0.65,
        metalness: 0.2,
      })
    );
    const mainRoof = new THREE.Mesh(roofGeo, roofMat);
    mainRoof.position.set(0.5, 1.3, 0.8);
    mainRoof.rotation.x = 0.22;
    mainRoof.castShadow = true;
    dioramaGroup.add(mainRoof);

    // Hanging Curtains (Indigo fabric panels)
    const curtainMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#1e1b4b",
        roughness: 0.95,
      })
    );
    const curtainGeo = trackGeo(new THREE.BoxGeometry(1.6, 0.7, 0.05));
    for (let i = 0; i < 3; i++) {
      const panel = new THREE.Mesh(curtainGeo, curtainMat);
      panel.position.set(-1.3 + i * 1.8, 0.8, 1.7);
      panel.rotation.x = 0.1;
      panel.castShadow = true;
      dioramaGroup.add(panel);
    }

    // 5. Stools
    const stoolSeatGeo = trackGeo(new THREE.CylinderGeometry(0.35, 0.35, 0.12, 12));
    const stoolSeatMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#7c2d12",
        roughness: 0.8,
      })
    );
    const stoolLegGeo = trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 6));
    const stoolLegMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#1e293b",
        roughness: 0.7,
        metalness: 0.5,
      })
    );

    const makeStool = (x: number, z: number) => {
      const stool = new THREE.Group();
      const seat = new THREE.Mesh(stoolSeatGeo, stoolSeatMat);
      seat.position.y = 0.85;
      seat.castShadow = true;
      stool.add(seat);

      for (let i = 0; i < 4; i++) {
        const leg = new THREE.Mesh(stoolLegGeo, stoolLegMat);
        const angle = (i * Math.PI) / 2 + Math.PI / 4;
        leg.position.set(Math.cos(angle) * 0.22, 0.45, Math.sin(angle) * 0.22);
        leg.rotation.z = Math.cos(angle) * -0.15;
        leg.rotation.x = Math.sin(angle) * 0.15;
        leg.castShadow = true;
        stool.add(leg);
      }
      
      stool.position.set(x, -1.8, z);
      return stool;
    };

    const stool1 = makeStool(-1.2, 2.0);
    const stool2 = makeStool(0.6, 2.0);
    const stool3 = makeStool(2.4, 2.0);
    dioramaGroup.add(stool1, stool2, stool3);

    // 6. Glowing Neon Signboard ("dEEP mISTRY cREATION" - customized layout!)
    const makeNeonTexture = (text: string) => {
      const textCanvas = document.createElement("canvas");
      textCanvas.width = 1024;
      textCanvas.height = 256;
      const ctx = textCanvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#0c0a09";
        ctx.fillRect(0, 0, 1024, 256);
        ctx.font = "bold 72px Courier New, monospace";
        ctx.fillStyle = "#3b82f6";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "#60a5fa";
        ctx.shadowBlur = 48;
        ctx.fillText(text, 512, 128);
      }
      return new THREE.CanvasTexture(textCanvas);
    };

    const signGeo = trackGeo(new THREE.BoxGeometry(4.6, 0.9, 0.15));
    const signMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: makeNeonTexture("dEEP mISTRY cREATION"),
        roughness: 0.2,
      })
    );
    const signBoard = new THREE.Mesh(signGeo, signMat);
    signBoard.position.set(0.5, 1.85, 1.08);
    signBoard.rotation.x = 0.22;
    dioramaGroup.add(signBoard);

    // Neon Frame Glow outer magenta boundary
    const frameGeo = trackGeo(new THREE.BoxGeometry(4.75, 1.05, 0.08));
    const frameMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#ec4899",
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
      })
    );
    const neonFrame = new THREE.Mesh(frameGeo, frameMat);
    neonFrame.position.set(0.5, 1.85, 1.05);
    neonFrame.rotation.x = 0.22;
    dioramaGroup.add(neonFrame);

    // 7. Red Lanterns hanging from roof corners
    const lanternGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.65, 12));
    const lanternMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#991b1b",
        roughness: 0.6,
      })
    );
    const lanternCapGeo = trackGeo(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 12));
    const capMat = trackMat(new THREE.MeshBasicMaterial({ color: "#1c1917" }));
    const lanternGlowGeo = trackGeo(new THREE.SphereGeometry(0.12, 8, 8));
    const glowMat = trackMat(new THREE.MeshBasicMaterial({ color: "#f59e0b" }));

    const makeLantern = (x: number, y: number, z: number) => {
      const group = new THREE.Group();
      const body = new THREE.Mesh(lanternGeo, lanternMat);
      body.castShadow = true;
      const capT = new THREE.Mesh(lanternCapGeo, capMat);
      capT.position.y = 0.35;
      const capB = new THREE.Mesh(lanternCapGeo, capMat);
      capB.position.y = -0.35;
      
      const bulb = new THREE.Mesh(lanternGlowGeo, glowMat);
      group.add(body, capT, capB, bulb);
      group.position.set(x, y, z);
      return group;
    };

    const lanternL = makeLantern(-2.4, 0.7, 2.1);
    const lanternR = makeLantern(3.4, 0.7, 2.1);
    dioramaGroup.add(lanternL, lanternR);

    // 8. COFFEE SHOP MUGS & COFFEE MACHINE details
    const mugGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.25, 12));
    const mugMat1 = trackMat(new THREE.MeshStandardMaterial({ color: "#d97706", roughness: 0.4 }));
    const mugMat2 = trackMat(new THREE.MeshStandardMaterial({ color: "#fafafa", roughness: 0.2 }));
    const handleGeo = trackGeo(new THREE.TorusGeometry(0.1, 0.04, 6, 12));

    const makeCoffeeMug = (x: number, z: number, mat: THREE.Material, hasCoffee = false) => {
      const group = new THREE.Group();
      const body = new THREE.Mesh(mugGeo, mat);
      body.castShadow = true;
      group.add(body);

      const handle = new THREE.Mesh(handleGeo, mat);
      handle.position.set(0.14, 0, 0);
      handle.rotation.z = Math.PI / 2;
      group.add(handle);

      if (hasCoffee) {
        // Coffee liquid surface inside the mug
        const liquidGeo = trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 12));
        const liquidMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: "#3f250b", // Rich coffee brown
            roughness: 0.1,
            metalness: 0.1,
          })
        );
        const liquid = new THREE.Mesh(liquidGeo, liquidMat);
        liquid.position.y = 0.1; // Place near the top rim of the mug
        group.add(liquid);
      }

      group.position.set(x, 0.15, z);
      return group;
    };

    let mug2LiquidMesh: THREE.Mesh | null = null;
    const mug1 = makeCoffeeMug(-0.8, 1.4, mugMat1, true);
    const mug2 = makeCoffeeMug(0.6, 1.4, mugMat2, true);
    mug2.children.forEach((child) => {
      if (child.name === "coffee-liquid") {
        mug2LiquidMesh = child as THREE.Mesh;
      }
    });
    dioramaGroup.add(mug1, mug2);

    // Espresso Coffee Maker
    const machineGroup = new THREE.Group();
    machineGroup.position.set(1.8, 0.45, 1.2);
    dioramaGroup.add(machineGroup);

    const machBodyGeo = trackGeo(new THREE.BoxGeometry(0.8, 0.9, 0.8));
    const machMat = trackMat(new THREE.MeshStandardMaterial({ color: "#475569", metalness: 0.8, roughness: 0.2 }));
    const machBody = new THREE.Mesh(machBodyGeo, machMat);
    machBody.castShadow = true;
    machineGroup.add(machBody);

    machBody.name = "coffee-maker";
    machBody.userData = { panelId: "inside-shop-interactive" };
    clickables.push(machBody);

    // --- Flickering Cyberpunk Wall Neon Sign ("SYS_ON") ---
    const makeNeonSign = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, 512, 128);
        ctx.font = "bold 80px Courier New, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        
        ctx.shadowColor = "#ec4899";
        ctx.shadowBlur = 15;
        ctx.strokeStyle = "#ec4899";
        ctx.lineWidth = 4;
        ctx.strokeText("SYS_ON", 256, 64);
        
        ctx.fillStyle = "#fafafa";
        ctx.fillText("SYS_ON", 256, 64);
      }
      const texture = new THREE.CanvasTexture(canvas);
      const signGeo = trackGeo(new THREE.PlaneGeometry(2.2, 0.55));
      const signMat = trackMat(
        new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
        })
      );
      const mesh = new THREE.Mesh(signGeo, signMat);
      mesh.position.set(0.5, 0.7, -0.43); // centered on back wall, high up
      return mesh;
    };
    const neonSign = makeNeonSign();
    dioramaGroup.add(neonSign);

    // --- AI Barista Hologram behind the counter ---
    const baristaGroup = new THREE.Group();
    baristaGroup.position.set(1.3, -0.6, 0.3); // behind counter, next to machine
    dioramaGroup.add(baristaGroup);

    const baristaBodyGeo = trackGeo(new THREE.CylinderGeometry(0.2, 0.15, 0.8, 6, 2, true));
    const baristaBodyMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#06b6d4",
        wireframe: true,
        transparent: true,
        opacity: 0.5,
      })
    );
    const baristaBody = new THREE.Mesh(baristaBodyGeo, baristaBodyMat);
    baristaBody.position.y = 0.4;
    baristaGroup.add(baristaBody);

    const baristaHeadGeo = trackGeo(new THREE.SphereGeometry(0.18, 8, 8));
    const baristaHeadMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#06b6d4",
        wireframe: true,
        transparent: true,
        opacity: 0.8,
      })
    );
    const baristaHead = new THREE.Mesh(baristaHeadGeo, baristaHeadMat);
    baristaHead.position.y = 1.05;
    baristaGroup.add(baristaHead);

    const baristaRingGeo = trackGeo(new THREE.RingGeometry(0.24, 0.26, 16));
    const baristaRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#ec4899",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      })
    );
    const baristaRing = new THREE.Mesh(baristaRingGeo, baristaRingMat);
    baristaRing.position.y = 1.05;
    baristaRing.rotation.x = Math.PI / 3;
    baristaGroup.add(baristaRing);

    const baristaHitboxGeo = trackGeo(new THREE.BoxGeometry(0.6, 1.6, 0.6));
    const baristaHitboxMat = trackMat(new THREE.MeshBasicMaterial({ visible: false }));
    const baristaHitbox = new THREE.Mesh(baristaHitboxGeo, baristaHitboxMat);
    baristaHitbox.position.y = 0.7;
    baristaHitbox.name = "barista";
    baristaHitbox.userData = { panelId: "inside-shop-interactive" };
    baristaGroup.add(baristaHitbox);
    clickables.push(baristaHitbox);

    const nozzleGeo = trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.25, 6));
    const nozzleMat = trackMat(new THREE.MeshStandardMaterial({ color: "#94a3b8", metalness: 0.9 }));
    const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
    nozzle.position.set(0, -0.3, 0.3);
    machineGroup.add(nozzle);

    // Steam particles rising from the coffee mugs
    const steamMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.25,
      })
    );
    const steamGeo = trackGeo(new THREE.SphereGeometry(0.04, 4, 4));
    
    const makeSteam = (centerX: number, centerZ: number) => {
      for (let i = 0; i < 4; i++) {
        const steam = new THREE.Mesh(steamGeo, steamMat);
        const yOffset = 0.25 + i * 0.12;
        steam.position.set(
          centerX + (Math.random() - 0.5) * 0.1,
          yOffset,
          centerZ + (Math.random() - 0.5) * 0.1
        );
        dioramaGroup.add(steam);
        steamEmitters.push({ mesh: steam, startY: 0.22 });
      }
    };
    makeSteam(-0.8, 1.4);
    makeSteam(0.6, 1.4);

    // 9. Street Lamp Post (Left corner)
    const lampPoleGeo = trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 6.5, 8));
    const lampMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#334155",
        roughness: 0.5,
        metalness: 0.7,
      })
    );
    const lampPost = new THREE.Mesh(lampPoleGeo, lampMat);
    lampPost.position.set(-4.5, 1.25, 3.2);
    lampPost.castShadow = true;
    dioramaGroup.add(lampPost);

    // Crossbar
    const crossGeo = trackGeo(new THREE.BoxGeometry(1.8, 0.12, 0.12));
    const crossBar = new THREE.Mesh(crossGeo, lampMat);
    crossBar.position.set(-4.5, 4.1, 3.2);
    crossBar.castShadow = true;
    dioramaGroup.add(crossBar);

    // 2 Glowing Bulbs
    const bulbGeo = trackGeo(new THREE.SphereGeometry(0.38, 16, 16));
    const bulbMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        blending: THREE.AdditiveBlending,
      })
    );
    
    const bulbL = new THREE.Mesh(bulbGeo, bulbMat);
    bulbL.position.set(-5.4, 3.9, 3.2);
    const bulbR = new THREE.Mesh(bulbGeo, bulbMat);
    bulbR.position.set(-3.6, 3.9, 3.2);
    dioramaGroup.add(bulbL, bulbR);





    // 10b. Cyber channel signpost pole (Front right corner)
    const channelPoleGeo = trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 4.0, 8));
    const channelPole = new THREE.Mesh(channelPoleGeo, lampMat);
    channelPole.position.set(3.4, 0.0, 2.8); // sits on right side platform
    channelPole.castShadow = true;
    dioramaGroup.add(channelPole);

    // INTERACTIVE SIGNPOST BOARDS
    const makeSignpostBoard = (text: string, yPos: number, id: string, colorHex: string, side: "left" | "right") => {
      const boardGroup = new THREE.Group();
      boardGroup.name = id;
      
      // Increased resolution (512x128) for super crisp, 4K-like text rendering!
      const boardGeo = trackGeo(new THREE.BoxGeometry(1.6, 0.4, 0.08));
      const boardTextCanvas = document.createElement("canvas");
      boardTextCanvas.width = 512;
      boardTextCanvas.height = 128;
      const ctx = boardTextCanvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#090514";
        ctx.fillRect(0, 0, 512, 128);
        ctx.font = "bold 52px Courier New, monospace";
        ctx.fillStyle = colorHex;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, 256, 64);
      }
      const textTexture = new THREE.CanvasTexture(boardTextCanvas);
      
      const boardMat = trackMat(
        new THREE.MeshBasicMaterial({
          map: textTexture,
        })
      );
      const boardMesh = new THREE.Mesh(boardGeo, boardMat);
      boardMesh.name = id;
      boardGroup.add(boardMesh);
      
      const borderGeo = trackGeo(new THREE.BoxGeometry(1.7, 0.46, 0.04));
      const borderMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
        })
      );
      const borderMesh = new THREE.Mesh(borderGeo, borderMat);
      borderMesh.name = id;
      boardGroup.add(borderMesh);

      const pinGeo = trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 4));
      const pinMat = trackMat(new THREE.MeshStandardMaterial({ color: "#475569", roughness: 0.6 }));
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.rotation.z = Math.PI / 2;
      
      if (side === "left") {
        pin.position.x = -0.8;
        boardGroup.position.set(-3.6, yPos, 3.2); // Mounts on left lamp post
        boardGroup.rotation.y = 0.35;
      } else {
        pin.position.x = 0.8;
        boardGroup.position.set(2.5, yPos, 2.8); // Mounts on right channel post
        boardGroup.rotation.y = -0.35;
      }
      
      pin.name = id;
      boardGroup.add(pin);
      dioramaGroup.add(boardGroup);
      
      boardMesh.userData = { panelId: id };
      clickables.push(boardMesh);
    };

     // Left Directory Boards (on lamp post)
    if (modeRef.current === "directory") {
      makeSignpostBoard("ABOUT", 2.4, "about", "#06b6d4", "left");
      makeSignpostBoard("SERVICES", 1.8, "services", "#3b82f6", "left");
      makeSignpostBoard("PROJECTS", 1.2, "projects", "#a855f7", "left");
      makeSignpostBoard("DAVLABS", 0.6, "davlabs", "#ec4899", "left");
      makeSignpostBoard("CONTACT", 0.0, "contact", "#f59e0b", "left");
    }

    // Right Channel Boards (on channel pole)
    if (modeRef.current === "channel") {
      makeSignpostBoard("GITHUB", 1.6, "github", "#cbd5e1", "right");
      makeSignpostBoard("LINKEDIN", 1.0, "linkedin", "#0077b5", "right");
    }

    // 11. CLICKABLE YOUTUBE SCREEN FOR THE GAME BOX
    let screenMesh: THREE.Mesh | null = null;
    let staticScreenMat: THREE.Material | null = null;
    let activeScreenMat: THREE.Material | null = null;
    let staticHeaderMat: THREE.Material | null = null;
    let activeHeaderMat: THREE.Material | null = null;
    let videoElement: HTMLVideoElement | null = null;

    const makeScreenTexture = () => {
      const textCanvas = document.createElement("canvas");
      textCanvas.width = 256;
      textCanvas.height = 128;
      const ctx = textCanvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#0c0a09";
        ctx.fillRect(0, 0, 256, 128);
        
        // Brand Name "DEEP CREATION"
        ctx.font = "bold 16px Courier New, monospace";
        ctx.fillStyle = "#60a5fa"; // Glowing light blue
        ctx.textAlign = "center";
        ctx.fillText("DEEP CREATION", 128, 25);

        ctx.fillStyle = "#ef4444";
        ctx.shadowColor = "#f87171";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(110, 48);
        ctx.lineTo(156, 70);
        ctx.lineTo(110, 92);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowBlur = 0;
        ctx.font = "bold 14px Courier New, monospace";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText("HOVER TO PLAY", 128, 115);
      }
      return new THREE.CanvasTexture(textCanvas);
    };

    staticScreenMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: makeScreenTexture(),
      })
    );

    // Dynamic Video Element for hover state
    videoElement = document.createElement("video");
    videoElement.src = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
    videoElement.crossOrigin = "anonymous";
    videoElement.loop = true;
    videoElement.muted = true;
    videoElement.playsInline = true;
    videoElement.load();
    
    const videoTex = new THREE.VideoTexture(videoElement);
    videoTex.colorSpace = THREE.SRGBColorSpace;
    
    activeScreenMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: videoTex,
      })
    );

    // 12. Retro Arcade Cabinet Game Machine (Right corner)
    if (modeRef.current === "channel") {
      const cabinetGroup = new THREE.Group();
      cabinetGroup.position.set(4.3, -0.9, 1.6);
      cabinetGroup.rotation.y = -0.7;
      dioramaGroup.add(cabinetGroup);

      const cabGeo1 = trackGeo(new THREE.BoxGeometry(1.2, 2.2, 1.1));
      const cabMat1 = trackMat(
        new THREE.MeshStandardMaterial({
          color: "#1e1b4b",
          roughness: 0.5,
          metalness: 0.2,
        })
      );
      const cabinetBody = new THREE.Mesh(cabGeo1, cabMat1);
      cabinetBody.castShadow = true;
      cabinetBody.receiveShadow = true;
      cabinetGroup.add(cabinetBody);

      const screenGeo = trackGeo(new THREE.BoxGeometry(1.0, 0.7, 0.05));
      screenMesh = new THREE.Mesh(screenGeo, staticScreenMat);
      screenMesh.position.set(0, 0.45, 0.56);
      screenMesh.rotation.x = 0;
      screenMesh.name = "youtube";
      screenMesh.userData = { panelId: "youtube" };
      cabinetGroup.add(screenMesh);
      clickables.push(screenMesh);

      const deckGeo = trackGeo(new THREE.BoxGeometry(1.15, 0.12, 0.4));
      const deckMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: "#312e81",
          roughness: 0.6,
        })
      );
      const controlDeck = new THREE.Mesh(deckGeo, deckMat);
      controlDeck.position.set(0, 0.08, 0.65);
      cabinetGroup.add(controlDeck);
    }

    // 13. Sitting Panda (composed of head, ears, body, arms, and sitting legs) on Stool 2
    const pandaGroup = new THREE.Group();
    pandaGroup.position.set(0.6, -0.95, 2.0); // Stool 2 seat surface
    pandaGroup.rotation.y = Math.PI - 0.2; // Facing the camera slightly angled
    dioramaGroup.add(pandaGroup);

    const pandaWhiteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#f8fafc",
        roughness: 0.85,
        metalness: 0.05,
      })
    );
    const pandaBlackMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#0f172a",
        roughness: 0.85,
        metalness: 0.05,
      })
    );
    const pandaGlowMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#22d3ee", // Cyan/electric blue glowing eyes
      })
    );
    const bambooMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#22c55e",
        roughness: 0.6,
      })
    );

    // Body (White Sphere)
    const pandaBodyGeo = trackGeo(new THREE.SphereGeometry(0.32, 6, 6));
    const pandaBody = new THREE.Mesh(pandaBodyGeo, pandaWhiteMat);
    pandaBody.position.y = 0.22;
    pandaBody.castShadow = true;
    pandaBody.receiveShadow = true;
    pandaGroup.add(pandaBody);

    // Chest / Shoulder band (Black Cylinder)
    const pandaChestGeo = trackGeo(new THREE.CylinderGeometry(0.30, 0.32, 0.16, 6));
    const pandaChest = new THREE.Mesh(pandaChestGeo, pandaBlackMat);
    pandaChest.position.y = 0.38;
    pandaChest.castShadow = true;
    pandaChest.receiveShadow = true;
    pandaGroup.add(pandaChest);

    // Head (White Sphere)
    const pandaHeadGeo = trackGeo(new THREE.SphereGeometry(0.24, 6, 6));
    const pandaHead = new THREE.Mesh(pandaHeadGeo, pandaWhiteMat);
    pandaHead.position.set(0, 0.62, 0.02);
    pandaHead.castShadow = true;
    pandaHead.receiveShadow = true;
    pandaGroup.add(pandaHead);

    // Snout (White Box)
    const pandaSnoutGeo = trackGeo(new THREE.BoxGeometry(0.12, 0.08, 0.10));
    const pandaSnout = new THREE.Mesh(pandaSnoutGeo, pandaWhiteMat);
    pandaSnout.position.set(0, 0.58, 0.22);
    pandaSnout.castShadow = true;
    pandaGroup.add(pandaSnout);

    // Nose (Black Box)
    const pandaNoseGeo = trackGeo(new THREE.BoxGeometry(0.04, 0.03, 0.03));
    const pandaNose = new THREE.Mesh(pandaNoseGeo, pandaBlackMat);
    pandaNose.position.set(0, 0.60, 0.27);
    pandaGroup.add(pandaNose);

    // Ears (Black Spheres)
    const pandaEarGeo = trackGeo(new THREE.SphereGeometry(0.07, 4, 4));
    
    const pandaEarL = new THREE.Mesh(pandaEarGeo, pandaBlackMat);
    pandaEarL.position.set(-0.18, 0.8, 0.02);
    pandaEarL.castShadow = true;
    pandaGroup.add(pandaEarL);

    const pandaEarR = new THREE.Mesh(pandaEarGeo, pandaBlackMat);
    pandaEarR.position.set(0.18, 0.8, 0.02);
    pandaEarR.castShadow = true;
    pandaGroup.add(pandaEarR);

    // Eye Patches (Black Boxes)
    const pandaEyePatchGeo = trackGeo(new THREE.BoxGeometry(0.07, 0.1, 0.02));
    
    const pandaEyePatchL = new THREE.Mesh(pandaEyePatchGeo, pandaBlackMat);
    pandaEyePatchL.position.set(-0.09, 0.64, 0.20);
    pandaEyePatchL.rotation.z = 0.25;
    pandaGroup.add(pandaEyePatchL);

    const pandaEyePatchR = new THREE.Mesh(pandaEyePatchGeo, pandaBlackMat);
    pandaEyePatchR.position.set(0.09, 0.64, 0.20);
    pandaEyePatchR.rotation.z = -0.25;
    pandaGroup.add(pandaEyePatchR);

    // Eyes (Cyan Glow Spheres)
    const pandaEyeGeo = trackGeo(new THREE.SphereGeometry(0.025, 4, 4));
    
    const pandaEyeL = new THREE.Mesh(pandaEyeGeo, pandaGlowMat);
    pandaEyeL.position.set(-0.09, 0.64, 0.21);
    pandaGroup.add(pandaEyeL);

    const pandaEyeR = new THREE.Mesh(pandaEyeGeo, pandaGlowMat);
    pandaEyeR.position.set(0.09, 0.64, 0.21);
    pandaGroup.add(pandaEyeR);

    // Arms (Black Cylinders)
    const pandaArmGeo = trackGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.35, 5));
    
    const pandaArmL = new THREE.Mesh(pandaArmGeo, pandaBlackMat);
    pandaArmL.position.set(-0.28, 0.38, 0.1);
    pandaArmL.rotation.z = Math.PI / 4;
    pandaArmL.rotation.x = -Math.PI / 6;
    pandaArmL.castShadow = true;
    pandaGroup.add(pandaArmL);

    const pandaArmR = new THREE.Mesh(pandaArmGeo, pandaBlackMat);
    pandaArmR.position.set(0.28, 0.38, 0.1);
    pandaArmR.rotation.z = -Math.PI / 4;
    pandaArmR.rotation.x = -Math.PI / 6;
    pandaArmR.castShadow = true;
    pandaGroup.add(pandaArmR);

    // Legs (Black Cylinders)
    const pandaLegGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.38, 5));
    
    const pandaLegL = new THREE.Mesh(pandaLegGeo, pandaBlackMat);
    pandaLegL.position.set(-0.18, 0.08, 0.20);
    pandaLegL.rotation.x = Math.PI / 2;
    pandaLegL.rotation.y = 0.2;
    pandaLegL.castShadow = true;
    pandaGroup.add(pandaLegL);

    const pandaLegR = new THREE.Mesh(pandaLegGeo, pandaBlackMat);
    pandaLegR.position.set(0.18, 0.08, 0.20);
    pandaLegR.rotation.x = Math.PI / 2;
    pandaLegR.rotation.y = -0.2;
    pandaLegR.castShadow = true;
    pandaGroup.add(pandaLegR);

    // Bamboo Stick (Green Cylinder)
    const bambooStickGeo = trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 5));
    const bambooStick = new THREE.Mesh(bambooStickGeo, bambooMat);
    bambooStick.position.set(-0.18, 0.45, 0.22);
    bambooStick.rotation.z = -0.2;
    bambooStick.rotation.x = 0.4;
    pandaGroup.add(bambooStick);

    // Panda Clickable Hitbox
    const pandaHitboxGeo = trackGeo(new THREE.BoxGeometry(0.8, 1.4, 0.8));
    const pandaHitboxMat = trackMat(
      new THREE.MeshBasicMaterial({
        visible: false,
      })
    );
    const pandaHitbox = new THREE.Mesh(pandaHitboxGeo, pandaHitboxMat);
    pandaHitbox.position.set(0, 0.6, 0); 
    pandaHitbox.name = "panda";
    pandaHitbox.userData = { panelId: "panda" };
    pandaGroup.add(pandaHitbox);
    clickables.push(pandaHitbox);

    const isPandaBouncingRef = { current: false };
    const pandaBounceTimeRef = { current: 0 };

    const baristaGlitchTimeRef = { current: 0 };
    const coffeeFillProgressRef = { current: 1.0 };

    const activeVents: THREE.Mesh[] = [];
    const triggerSteamVent = () => {
      const nozzleWorldPos = new THREE.Vector3(1.8, 0.15, 1.5);
      const ventGeo = trackGeo(new THREE.SphereGeometry(0.03, 5, 5));
      
      for (let i = 0; i < 20; i++) {
        const ventMat = trackMat(
          new THREE.MeshBasicMaterial({
            color: "#e2e8f0",
            transparent: true,
            opacity: 0.4 + Math.random() * 0.3,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        const p = new THREE.Mesh(ventGeo, ventMat);
        
        p.position.copy(nozzleWorldPos);
        p.position.x += (Math.random() - 0.5) * 0.04;
        p.position.y += (Math.random() - 0.5) * 0.04;
        p.position.z += (Math.random() - 0.5) * 0.04;
        
        p.userData = {
          vx: (Math.random() - 0.5) * 0.015 - 0.01,
          vy: -0.01 - Math.random() * 0.02,
          vz: 0.01 + Math.random() * 0.03,
          decay: 0.008 + Math.random() * 0.008,
          scaleSpeed: 0.03 + Math.random() * 0.03,
        };
        
        dioramaGroup.add(p);
        activeVents.push(p);
      }
    };

    const handleObjectClick = (targetObj: THREE.Object3D): boolean => {
      const panelId = targetObj.userData.panelId;
      sound.resume();

      if (isInsideShopRef.current) {
        if (panelId === "inside-shop-interactive" || targetObj.name === "coffee-maker") {
          if (targetObj.name === "monitor") {
            sound.playGlitch();
            window.dispatchEvent(
              new CustomEvent("hud-log", {
                detail: {
                  text: "[WORKSTATION]: Recompiling environment scripts... SUCCESS.",
                  type: "success"
                }
              })
            );
          } else if (targetObj.name === "server") {
            sound.playGlitch();
            window.dispatchEvent(
              new CustomEvent("hud-log", {
                detail: {
                  text: "[SERVER]: Integrity check 100%. Node load standard.",
                  type: "success"
                }
              })
            );
          } else if (targetObj.name === "hologram") {
            sound.playGlitch();
            window.dispatchEvent(
              new CustomEvent("hud-log", {
                detail: {
                  text: "[BLUEPRINT]: Holographic geometry coordinates resynced.",
                  type: "success"
                }
              })
            );
          } else if (targetObj.name === "barista") {
            sound.playGlitch();
            baristaGlitchTimeRef.current = 1.0;
            window.dispatchEvent(
              new CustomEvent("hud-log", {
                detail: {
                  text: "[AI BARISTA]: Coffee cycle initiated. Ready for compiler inputs.",
                  type: "success"
                }
              })
            );
          } else if (targetObj.name === "coffee-maker") {
            sound.playSteamVent();
            triggerSteamVent();
            coffeeFillProgressRef.current = 0.0;
            window.dispatchEvent(
              new CustomEvent("hud-log", {
                detail: {
                  text: "[COFFEE MAKER]: Espresso extraction venting started.",
                  type: "success"
                }
              })
            );
          }
          return true;
        }
        return false;
      } else {
        if (panelId === "panda") {
          isPandaBouncingRef.current = true;
          pandaBounceTimeRef.current = 0;
          sound.playClick();
          window.dispatchEvent(
            new CustomEvent("hud-log", {
              detail: {
                text: "[PANDA]: Click input registered. Triggering reactive body bounce.",
                type: "success"
              }
            })
          );
          return true;
        } else if (panelId === "inside-shop" || panelId === "inside-shop-interactive") {
          if (!isInsideShopRef.current) {
            isInsideShopRef.current = true;
            setIsInside(true);
            sound.playZoomIn();
            window.dispatchEvent(
              new CustomEvent("hud-log", {
                detail: {
                  text: "[SYSTEM]: Counter access gesture registered. Flying camera inside...",
                  type: "success"
                }
              })
            );
          }
          return true;
        } else if (panelId) {
          sound.playClick();
          onSelectPanelRef.current(panelId);
          return true;
        }
        return false;
      }
    };

    // Cyberpunk Neon Rain System
    const rainCount = 150;
    const rainGeometry = trackGeo(new THREE.BufferGeometry());
    const rainPositions = new Float32Array(rainCount * 3 * 2);
    const rainVelocities: number[] = [];

    for (let i = 0; i < rainCount; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = Math.random() * 22 - 2;
      const z = (Math.random() - 0.5) * 20;

      const idx = i * 6;
      rainPositions[idx] = x;
      rainPositions[idx + 1] = y;
      rainPositions[idx + 2] = z;
      rainPositions[idx + 3] = x;
      rainPositions[idx + 4] = y - 0.8;
      rainPositions[idx + 5] = z;

      rainVelocities.push(0.35 + Math.random() * 0.2);
    }

    rainGeometry.setAttribute("position", new THREE.BufferAttribute(rainPositions, 3));
    const rainMaterial = trackMat(
      new THREE.LineBasicMaterial({
        color: "#22d3ee",
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
      })
    );
    const rainSystem = new THREE.LineSegments(rainGeometry, rainMaterial);
    scene.add(rainSystem);

    // Ground Splash Ripple System
    const ripplePoolSize = 15;
    const ripples: { mesh: THREE.Mesh; scale: number; maxScale: number; speed: number; active: boolean }[] = [];
    const rippleGeo = trackGeo(new THREE.RingGeometry(0.02, 0.08, 16));
    const rippleMatBase = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#22d3ee",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );

    for (let i = 0; i < ripplePoolSize; i++) {
      const mesh = new THREE.Mesh(rippleGeo, rippleMatBase.clone());
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = -1.98;
      mesh.visible = false;
      dioramaGroup.add(mesh);

      ripples.push({
        mesh,
        scale: 1,
        maxScale: 1.5 + Math.random() * 2.0,
        speed: 0.04 + Math.random() * 0.03,
        active: false,
      });
    }

    let nextRippleIdx = 0;
    const triggerSplash = (x: number, z: number) => {
      const rip = ripples[nextRippleIdx];
      rip.mesh.position.x = x;
      rip.mesh.position.z = z;
      rip.mesh.scale.set(1, 1, 1);
      rip.scale = 1;
      rip.mesh.visible = true;
      (rip.mesh.material as THREE.MeshBasicMaterial).opacity = 0.8;
      rip.active = true;
      nextRippleIdx = (nextRippleIdx + 1) % ripplePoolSize;
    };

    // Holographic Binary Emitter Sprite
    const createBinarySprite = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, 64, 64);
        ctx.font = "bold 48px Courier New, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "#06b6d4";
        ctx.shadowBlur = 15;
        ctx.fillText(Math.random() > 0.5 ? "1" : "0", 32, 32);
      }
      return new THREE.CanvasTexture(canvas);
    };

    // Holographic Binary Particles
    const binaryCount = 40;
    const binaryGeometry = trackGeo(new THREE.BufferGeometry());
    const binaryPositions = new Float32Array(binaryCount * 3);
    const binarySpeeds: number[] = [];

    const cyanBinaryMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.35,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        map: createBinarySprite(),
        depthWrite: false,
      })
    );

    for (let i = 0; i < binaryCount; i++) {
      const i3 = i * 3;
      binaryPositions[i3] = 0.5 + (Math.random() - 0.5) * 1.5;
      binaryPositions[i3 + 1] = 1.54 + Math.random() * 2.2;
      binaryPositions[i3 + 2] = (Math.random() - 0.5) * 1.5;
      binarySpeeds.push(0.015 + Math.random() * 0.015);
    }

    binaryGeometry.setAttribute("position", new THREE.BufferAttribute(binaryPositions, 3));
    const binarySystem = new THREE.Points(binaryGeometry, cyanBinaryMat);
    if (modeRef.current === "directory") {
      dioramaGroup.add(binarySystem);
    }

    // --- DIORAMA INTERIOR DETAILS ---
    const interiorGroup = new THREE.Group();
    dioramaGroup.add(interiorGroup);

    // Cyberpunk Neon Interior Lights
    // 1. Warm orange horizontal tube light under the roof inside
    const tubeLightGeo = trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 3.8, 8));
    tubeLightGeo.rotateZ(Math.PI / 2);
    const tubeLightMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#f59e0b",
      })
    );
    const tubeLight = new THREE.Mesh(tubeLightGeo, tubeLightMat);
    tubeLight.position.set(0.5, 0.95, -0.1);
    interiorGroup.add(tubeLight);

    const ceilingPointLight = new THREE.PointLight("#f59e0b", 4.2, 5, 1.2);
    ceilingPointLight.position.set(0.5, 0.85, -0.1);
    interiorGroup.add(ceilingPointLight);

    // 2. Cyan desk glow light above hacker desk
    const deskPointLight = new THREE.PointLight("#00ffff", 5.5, 4.5, 1.4);
    deskPointLight.position.set(1.4, -0.9, -0.1);
    deskPointLight.castShadow = true;
    interiorGroup.add(deskPointLight);

    // 3. Magenta server glow light near server rack
    const serverPointLight = new THREE.PointLight("#ec4899", 5.5, 4.5, 1.4);
    serverPointLight.position.set(-1.4, -0.1, 0.2);
    serverPointLight.castShadow = true;
    interiorGroup.add(serverPointLight);

    // 1. Workstation Desk
    const deskGeo = trackGeo(new THREE.BoxGeometry(1.8, 0.5, 0.7));
    const deskMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#0f172a",
        roughness: 0.8,
        metalness: 0.3,
      })
    );
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(1.4, -1.75, -0.1);
    desk.castShadow = true;
    desk.receiveShadow = true;
    interiorGroup.add(desk);

    // 2. Workstation Curved Monitor (Hacker Screen)
    const termCanvas = document.createElement("canvas");
    termCanvas.width = 256;
    termCanvas.height = 128;
    const termCtx = termCanvas.getContext("2d");
    const termTexture = new THREE.CanvasTexture(termCanvas);

    const monitorGeo = trackGeo(new THREE.BoxGeometry(0.8, 0.45, 0.04));
    const monitorScreenMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: termTexture,
      })
    );
    const monitor = new THREE.Mesh(monitorGeo, monitorScreenMat);
    monitor.position.set(1.4, -1.4, -0.1);
    monitor.rotation.y = -0.3;
    interiorGroup.add(monitor);

    monitor.name = "monitor";
    monitor.userData = { panelId: "inside-shop-interactive" };
    clickables.push(monitor);

    // Monitor stand
    const standGeo = trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.15, 6));
    const standMat = trackMat(new THREE.MeshStandardMaterial({ color: "#1c1917", metalness: 0.8 }));
    const stand = new THREE.Mesh(standGeo, standMat);
    stand.position.set(1.4, -1.55, -0.1);
    interiorGroup.add(stand);

    // 3. Glowing Server Rack Cabinet
    const serverGeo = trackGeo(new THREE.BoxGeometry(1.0, 3.2, 0.8));
    const serverMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#0c0a09",
        roughness: 0.5,
        metalness: 0.8,
      })
    );
    const serverRack = new THREE.Mesh(serverGeo, serverMat);
    serverRack.position.set(-1.4, -0.4, -0.15);
    serverRack.castShadow = true;
    interiorGroup.add(serverRack);

    serverRack.name = "server";
    serverRack.userData = { panelId: "inside-shop-interactive" };
    clickables.push(serverRack);

    // Blinking Server LEDs
    const ledCount = 12;
    const leds: THREE.Mesh[] = [];
    const ledColors = ["#ef4444", "#22c55e", "#3b82f6", "#06b6d4"];
    const ledGeo = trackGeo(new THREE.SphereGeometry(0.025, 6, 6));

    for (let i = 0; i < ledCount; i++) {
      const ledMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: ledColors[Math.floor(Math.random() * ledColors.length)],
        })
      );
      const led = new THREE.Mesh(ledGeo, ledMat);
      const row = Math.floor(i / 2);
      const col = i % 2;
      led.position.set(
        -1.4 + (col === 0 ? -0.2 : 0.2), 
        0.8 - row * 0.4, 
        0.26
      );
      interiorGroup.add(led);
      leds.push(led);
    }

    // 4. Floating Holographic Design Construct Blueprint
    const blueprintGroup = new THREE.Group();
    blueprintGroup.position.set(1.3, -1.0, -0.1);
    interiorGroup.add(blueprintGroup);

    const holoGeo = trackGeo(new THREE.ConeGeometry(0.18, 0.35, 4, 1, true));
    const holoMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#06b6d4",
        wireframe: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const holoMesh = new THREE.Mesh(holoGeo, holoMat);
    holoMesh.name = "hologram";
    holoMesh.userData = { panelId: "inside-shop-interactive" };
    clickables.push(holoMesh);
    blueprintGroup.add(holoMesh);

    const holoRingGeo = trackGeo(new THREE.RingGeometry(0.12, 0.15, 16));
    const holoRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#06b6d4",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const holoRing = new THREE.Mesh(holoRingGeo, holoRingMat);
    holoRing.rotation.x = -Math.PI / 2;
    holoRing.position.y = -0.185;
    blueprintGroup.add(holoRing);

    const holoBeamGeo = trackGeo(new THREE.CylinderGeometry(0.01, 0.14, 0.2, 8, 1, true));
    const holoBeamMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#06b6d4",
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const holoBeam = new THREE.Mesh(holoBeamGeo, holoBeamMat);
    holoBeam.position.y = -0.285;
    blueprintGroup.add(holoBeam);

    const isInsideShopRef = { current: false };
    const termLines = [
      "DAVLABS INIT V1.02",
      "SYS: ACCESS GRANTED",
      "PORTFOLIO: ONLINE",
      "COMPILING SYSTEM DATA..."
    ];
    let termProgress = 0;
    let termLineTimer = 0;


    // 14. DAVLABS TOWER Holographic System above the roof
    let headerMesh: THREE.Mesh | null = null;
    let nodeWeb: THREE.Mesh | null = null;
    let nodeAI: THREE.Mesh | null = null;
    let nodeApp: THREE.Mesh | null = null;
    let laserRoot: THREE.Line | null = null;
    let laserWeb: THREE.Line | null = null;
    let laserAI: THREE.Line | null = null;
    let laserApp: THREE.Line | null = null;
    let lightBeam: THREE.Mesh | null = null;

    if (modeRef.current === "directory") {
      const projectorGeo = trackGeo(new THREE.CylinderGeometry(0.4, 0.5, 0.15, 8));
      const projectorMat = trackMat(new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.5 }));
      const projector = new THREE.Mesh(projectorGeo, projectorMat);
      projector.position.set(0.5, 1.45, 0.0);
      projector.castShadow = true;
      dioramaGroup.add(projector);

      const emitterRingGeo = trackGeo(new THREE.TorusGeometry(0.25, 0.04, 8, 16));
      const emitterRingMat = trackMat(new THREE.MeshBasicMaterial({ color: "#06b6d4" }));
      const emitterRing = new THREE.Mesh(emitterRingGeo, emitterRingMat);
      emitterRing.position.set(0.5, 1.54, 0.0);
      emitterRing.rotation.x = Math.PI / 2;
      dioramaGroup.add(emitterRing);

      const beamGeo = trackGeo(new THREE.CylinderGeometry(1.6, 0.2, 2.2, 16, 1, true));
      const beamMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: "#06b6d4",
          transparent: true,
          opacity: 0.08,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      lightBeam = new THREE.Mesh(beamGeo, beamMat);
      lightBeam.position.set(0.5, 2.65, 0.0);
      dioramaGroup.add(lightBeam);

      const makeTowerHeaderTexture = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = 160;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, 512, 160);
          ctx.strokeStyle = "#06b6d4";
          ctx.lineWidth = 4;
          ctx.strokeRect(10, 10, 492, 140);
          ctx.strokeStyle = "#a855f7";
          ctx.lineWidth = 1;
          ctx.strokeRect(14, 14, 484, 132);

          ctx.font = "bold 44px Courier New, monospace";
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "center";
          ctx.shadowColor = "#06b6d4";
          ctx.shadowBlur = 15;
          ctx.fillText("DEEP CREATION", 256, 75);

          ctx.font = "bold 24px Courier New, monospace";
          ctx.fillStyle = "#a855f7";
          ctx.shadowColor = "#a855f7";
          ctx.shadowBlur = 8;
          ctx.fillText("AI • WEB • APPS", 256, 120);
        }
        return new THREE.CanvasTexture(canvas);
      };

      const headerGeo = trackGeo(new THREE.PlaneGeometry(3.0, 0.95));
      staticHeaderMat = trackMat(
        new THREE.MeshBasicMaterial({
          map: makeTowerHeaderTexture(),
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      activeHeaderMat = trackMat(
        new THREE.MeshBasicMaterial({
          map: videoTex,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      headerMesh = new THREE.Mesh(headerGeo, staticHeaderMat);
      headerMesh.position.set(0.5, 4.3, 0.0);
      headerMesh.name = "youtube";
      headerMesh.userData = { panelId: "youtube" };
      dioramaGroup.add(headerMesh);
      clickables.push(headerMesh);

      const makeNodeTexture = (text: string) => {
        const canvas = document.createElement("canvas");
        canvas.width = 256;
        canvas.height = 96;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, 256, 96);
          ctx.strokeStyle = "#a855f7";
          ctx.lineWidth = 3;
          ctx.strokeRect(6, 6, 244, 84);

          ctx.font = "bold 26px Courier New, monospace";
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.shadowColor = "#a855f7";
          ctx.shadowBlur = 10;
          ctx.fillText(text, 128, 48);
        }
        return new THREE.CanvasTexture(canvas);
      };

      const nodeGeo = trackGeo(new THREE.PlaneGeometry(1.1, 0.42));
      const nodeMatWeb = trackMat(
        new THREE.MeshBasicMaterial({
          map: makeNodeTexture("Website"),
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      const nodeMatAI = trackMat(
        new THREE.MeshBasicMaterial({
          map: makeNodeTexture("AI Bot"),
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      const nodeMatApp = trackMat(
        new THREE.MeshBasicMaterial({
          map: makeNodeTexture("Mobile App"),
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );

      nodeWeb = new THREE.Mesh(nodeGeo, nodeMatWeb);
      nodeAI = new THREE.Mesh(nodeGeo, nodeMatAI);
      nodeApp = new THREE.Mesh(nodeGeo, nodeMatApp);

      nodeWeb.position.set(-1.1, 3.2, 0.0);
      nodeAI.position.set(0.5, 3.2, 0.0);
      nodeApp.position.set(2.1, 3.2, 0.0);

      dioramaGroup.add(nodeWeb, nodeAI, nodeApp);

      const makeLaser = (p1: THREE.Vector3, p2: THREE.Vector3, color: string) => {
        const points = [p1, p2];
        const laserGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(points));
        const laserMat = trackMat(
          new THREE.LineBasicMaterial({
            color: color,
            blending: THREE.AdditiveBlending,
          })
        );
        return new THREE.Line(laserGeo, laserMat);
      };

      laserRoot = makeLaser(new THREE.Vector3(0.5, 3.82, 0.0), new THREE.Vector3(0.5, 3.55, 0.0), "#06b6d4");
      laserWeb = makeLaser(new THREE.Vector3(0.5, 3.55, 0.0), new THREE.Vector3(-1.1, 3.41, 0.0), "#a855f7");
      laserAI = makeLaser(new THREE.Vector3(0.5, 3.55, 0.0), new THREE.Vector3(0.5, 3.41, 0.0), "#a855f7");
      laserApp = makeLaser(new THREE.Vector3(0.5, 3.55, 0.0), new THREE.Vector3(2.1, 3.41, 0.0), "#a855f7");

      dioramaGroup.add(laserRoot, laserWeb, laserAI, laserApp);
    }


    // 15. Sagging electric cables

    const createCable = (p1: THREE.Vector3, p2: THREE.Vector3) => {
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      mid.y -= 0.55;
      const curve = new THREE.CatmullRomCurve3([p1, mid, p2]);
      const points = curve.getPoints(16);
      const cableGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(points));
      const cableMat = trackMat(new THREE.LineBasicMaterial({ color: "#0c0a09" }));
      const cable = new THREE.Line(cableGeo, cableMat);
      dioramaGroup.add(cable);
    };

    createCable(new THREE.Vector3(-4.5, 4.1, 3.2), new THREE.Vector3(0.5, 2.2, 0.8));
    createCable(new THREE.Vector3(-2.8, 1.4, -0.6), new THREE.Vector3(-4.5, 3.2, 3.2));
    createCable(new THREE.Vector3(3.8, 1.4, -0.6), new THREE.Vector3(3.4, 2.0, 2.8));

    // DRAG ROTATION & RAYCAST LISTENERS
    let isDragging = false;
    let previousMouseX = 0;
    let previousMouseY = 0;
    let dioramaRotationY = -0.5;
    let dioramaRotationX = 0.12;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;

    const raycaster = new THREE.Raycaster();
    const mouse2D = new THREE.Vector2();

    const handleMouseDown = (event: MouseEvent) => {
      isDragging = true;
      previousMouseX = event.clientX;
      previousMouseY = event.clientY;
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;

      mouse2D.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse2D.y = -(event.clientY / window.innerHeight) * 2 + 1;

      let isOverYoutube = false;

      if (isStartedRef.current) {
        raycaster.setFromCamera(mouse2D, camera);
        const intersects = raycaster.intersectObjects(clickables);
        if (intersects.length > 0) {
          document.body.style.cursor = "pointer";
          const hitObj = intersects[0].object;
          if (hitObj.name === "youtube") {
            isOverYoutube = true;
          }
        } else {
          document.body.style.cursor = "default";
        }
      }

      if (isOverYoutube) {
        if (videoElement) {
          videoElement.play().catch(() => {});
        }
        if (headerMesh && activeHeaderMat && headerMesh.material !== activeHeaderMat) {
          headerMesh.material = activeHeaderMat;
        }
        if (screenMesh && activeScreenMat && screenMesh.material !== activeScreenMat) {
          screenMesh.material = activeScreenMat;
        }
      } else {
        if (videoElement) {
          videoElement.pause();
          videoElement.currentTime = 0; // Reset video to start
        }
        if (headerMesh && staticHeaderMat && headerMesh.material !== staticHeaderMat) {
          headerMesh.material = staticHeaderMat;
        }
        if (screenMesh && staticScreenMat && screenMesh.material !== staticScreenMat) {
          screenMesh.material = staticScreenMat;
        }
      }

      if (isDragging) {
        const deltaX = event.clientX - previousMouseX;
        const deltaY = event.clientY - previousMouseY;

        dioramaRotationY += deltaX * 0.006;
        dioramaRotationX += deltaY * 0.004;

        dioramaRotationX = Math.max(-0.25, Math.min(0.7, dioramaRotationX));

        previousMouseX = event.clientX;
        previousMouseY = event.clientY;
      }
    };

    const handleMouseUp = (event: MouseEvent) => {
      isDragging = false;

      if (isStartedRef.current) {
        sound.resume();
        mouse2D.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse2D.y = -(event.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse2D, camera);
        const intersects = raycaster.intersectObjects(clickables);

        if (intersects.length > 0) {
          const hit = handleObjectClick(intersects[0].object);
          if (isInsideShopRef.current && !hit) {
            handleExitShop();
          }
        } else if (isInsideShopRef.current) {
          handleExitShop();
        }
      }
    };

    const handleMouseEnter = () => { isMouseInside = true; };
    const handleMouseLeave = () => { isMouseInside = false; };
    canvas.addEventListener("mouseenter", handleMouseEnter);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    // Touch Support
    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 1) {
        isDragging = true;
        previousMouseX = event.touches[0].clientX;
        previousMouseY = event.touches[0].clientY;
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (isDragging && event.touches.length === 1) {
        const deltaX = event.touches[0].clientX - previousMouseX;
        const deltaY = event.touches[0].clientY - previousMouseY;

        dioramaRotationY += deltaX * 0.009;
        dioramaRotationX += deltaY * 0.006;
        dioramaRotationX = Math.max(-0.25, Math.min(0.7, dioramaRotationX));

        previousMouseX = event.touches[0].clientX;
        previousMouseY = event.touches[0].clientY;
      }
    };

    const handleTouchEnd = (event: TouchEvent) => {
      isDragging = false;

      if (isStartedRef.current && event.changedTouches.length === 1) {
        sound.resume();
        mouse2D.x = (event.changedTouches[0].clientX / window.innerWidth) * 2 - 1;
        mouse2D.y = -(event.changedTouches[0].clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse2D, camera);
        const intersects = raycaster.intersectObjects(clickables);

        if (intersects.length > 0) {
          const hit = handleObjectClick(intersects[0].object);
          if (isInsideShopRef.current && !hit) {
            handleExitShop();
          }
        } else if (isInsideShopRef.current) {
          handleExitShop();
        }
      }
    };

    canvas.addEventListener("touchstart", handleTouchStart, { passive: true });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });
    canvas.addEventListener("touchend", handleTouchEnd);

    // Shop interior escape transitions
    const handleExitShop = () => {
      isInsideShopRef.current = false;
      setIsInside(false);
      sound.playZoomOut();
      window.dispatchEvent(
        new CustomEvent("hud-log", {
          detail: {
            text: "[SYSTEM]: Returned to main orbital view.",
            type: "sys",
          },
        })
      );
    };

    window.addEventListener("exit-shop-interior", handleExitShop);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isInsideShopRef.current) {
        handleExitShop();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY > 0 && isInsideShopRef.current) {
        handleExitShop();
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: true });

    // Resize Observer
    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // Animation Loop
    const clock = new THREE.Clock();
    let animationFrameId: number;
    const currentLookAt = new THREE.Vector3(0, 0.4, 0);

    const tick = () => {
      const elapsedTime = clock.getElapsedTime();

      // Cyber dust particles wave
      const posArr = particlesGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        posArr[i3 + 1] += Math.sin(elapsedTime + posArr[i3]) * 0.006;
      }
      particlesGeometry.attributes.position.needsUpdate = true;

      // Emitters steam
      steamEmitters.forEach((emitter) => {
        emitter.mesh.position.y += 0.005;
        const heightRatio = (emitter.mesh.position.y - emitter.startY) / 0.6;
        (emitter.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.25 * (1 - heightRatio));
        
        if (emitter.mesh.position.y > emitter.startY + 0.6) {
          emitter.mesh.position.y = emitter.startY;
          emitter.mesh.position.x = emitter.mesh.position.x + (Math.random() - 0.5) * 0.02;
        }
      });

      // Update Cyberpunk Rain
      const rainPosArr = rainGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < rainCount; i++) {
        const idx = i * 6;
        const vel = rainVelocities[i];

        rainPosArr[idx + 1] -= vel;
        rainPosArr[idx + 4] -= vel;

        if (rainPosArr[idx + 1] < -2) {
          const x = (Math.random() - 0.5) * 20;
          const z = (Math.random() - 0.5) * 20;
          const y = 20;

          rainPosArr[idx] = x;
          rainPosArr[idx + 1] = y;
          rainPosArr[idx + 2] = z;
          rainPosArr[idx + 3] = x;
          rainPosArr[idx + 4] = y - 0.8;
          rainPosArr[idx + 5] = z;

          triggerSplash(x, z);
        }
      }
      rainGeometry.attributes.position.needsUpdate = true;

      // Update Splash Ripples
      ripples.forEach((rip) => {
        if (!rip.active) return;
        rip.scale += rip.speed;
        rip.mesh.scale.set(rip.scale, rip.scale, 1);
        const opacityRatio = 1 - (rip.scale / rip.maxScale);
        (rip.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.8 * opacityRatio);
        if (rip.scale >= rip.maxScale) {
          rip.active = false;
          rip.mesh.visible = false;
        }
      });

      // Update Holographic Binary Code Emitter
      if (modeRef.current === "directory" && binarySystem) {
        const binPosArr = binaryGeometry.attributes.position.array as Float32Array;
        for (let i = 0; i < binaryCount; i++) {
          const i3 = i * 3;
          binPosArr[i3 + 1] += binarySpeeds[i];
          binPosArr[i3] += Math.sin(elapsedTime * 3 + i) * 0.003;
          binPosArr[i3 + 2] += Math.cos(elapsedTime * 3 + i) * 0.003;

          if (binPosArr[i3 + 1] > 3.8) {
            binPosArr[i3] = 0.5 + (Math.random() - 0.5) * 0.8;
            binPosArr[i3 + 1] = 1.54;
            binPosArr[i3 + 2] = (Math.random() - 0.5) * 0.8;
          }
        }
        binaryGeometry.attributes.position.needsUpdate = true;
        cyanBinaryMat.opacity = 0.5 + Math.sin(elapsedTime * 25.0) * 0.2 * Math.random();
      }

      // Update Hacker Screen Terminal Logs
      termLineTimer += 1;
      if (termLineTimer > 35) {
        termLineTimer = 0;
        termProgress = (termProgress + 12) % 100;
        
        const potentialLogs = [
          "CPU RUNNING: 28%",
          "RAIN SYNC: ESTABLISHED",
          "CORE: TEMP STABLE",
          "COMPILING ASSETS...",
          "HANDSHAKE PROTOCOL: OK",
          "PANDA PHYSICS: IDLE",
          "CONNECTING PORT 3001...",
          "SYS STATUS: SYSTEM_ONLINE"
        ];
        
        termLines.push(potentialLogs[Math.floor(Math.random() * potentialLogs.length)]);
        if (termLines.length > 5) {
          termLines.shift();
        }
      }

      if (termCtx) {
        termCtx.fillStyle = "#020617";
        termCtx.fillRect(0, 0, 256, 128);

        termCtx.strokeStyle = "rgba(6, 182, 212, 0.05)";
        termCtx.lineWidth = 1;
        for (let y = 0; y < 128; y += 4) {
          termCtx.beginPath();
          termCtx.moveTo(0, y);
          termCtx.lineTo(256, y);
          termCtx.stroke();
        }

        termCtx.font = "11px Courier New, monospace";
        termCtx.fillStyle = "#22d3ee";
        termCtx.shadowColor = "#22d3ee";
        termCtx.shadowBlur = 4;
        
        termLines.forEach((line, idx) => {
          termCtx.fillText(line, 10, 20 + idx * 16);
        });

        termCtx.fillStyle = "rgba(6, 182, 212, 0.15)";
        termCtx.fillRect(10, 105, 236, 10);
        termCtx.fillStyle = "#22d3ee";
        termCtx.fillRect(10, 105, 2.36 * termProgress, 10);
        
        termTexture.needsUpdate = true;
      }

      // Blinking Server LEDs
      if (Math.random() < 0.15) {
        leds.forEach((led) => {
          if (Math.random() < 0.3) {
            led.visible = !led.visible;
          }
          if (Math.random() < 0.08) {
            const colors = ["#ef4444", "#22c55e", "#3b82f6", "#06b6d4"];
            (led.material as THREE.MeshBasicMaterial).color.set(colors[Math.floor(Math.random() * colors.length)]);
          }
        });
      }

      // Rotate Hologram Blueprint
      blueprintGroup.rotation.y = elapsedTime * 1.5;
      holoMesh.position.y = Math.sin(elapsedTime * 4.0) * 0.03;
      holoMat.opacity = 0.5 + Math.sin(elapsedTime * 20.0) * 0.2 * Math.random();

      // Update Panda Bounce Animation
      if (isPandaBouncingRef.current) {
        pandaBounceTimeRef.current += 0.05;
        const time = pandaBounceTimeRef.current;
        
        const amplitude = 0.5;
        const frequency = 8;
        const decay = Math.exp(-time * 1.5);
        
        const bounceY = amplitude * Math.abs(Math.sin(frequency * time)) * decay;
        pandaGroup.position.y = -0.95 + bounceY;

        const squash = 1 + 0.15 * Math.sin(frequency * time) * decay;
        const stretch = 1 - 0.1 * Math.sin(frequency * time) * decay;
        pandaGroup.scale.set(stretch, squash, stretch);

        pandaEarL.position.y = 0.8 + Math.sin(time * 15) * 0.05 * decay;
        pandaEarR.position.y = 0.8 - Math.sin(time * 15) * 0.05 * decay;

        if (time > 3.0) {
          isPandaBouncingRef.current = false;
          pandaGroup.position.y = -0.95;
          pandaGroup.scale.set(1, 1, 1);
          pandaEarL.position.y = 0.8;
          pandaEarR.position.y = 0.8;
        }
      }

      // Rotate diorama according to mouse position if inside, otherwise rotate automatically
      if (isInsideShopRef.current) {
        if (!isDragging) {
          dioramaRotationY += 0.0015;
        }
        // Smoothly interpolate dioramaRotationX back to 0.0 (counter level) so it aligns with eye-height
        dioramaRotationX += (0.0 - dioramaRotationX) * 0.03;
      } else if (isMouseInside && isStartedRef.current) {
        const targetRotY = -0.5 + mouseX * 0.8;
        const targetRotX = 0.12 - mouseY * 0.4;
        dioramaRotationY += (targetRotY - dioramaRotationY) * 0.05;
        dioramaRotationX += (targetRotX - dioramaRotationX) * 0.05;
      } else {
        if (!isDragging) {
          dioramaRotationY += 0.0015;
        }
        dioramaRotationX += (0.12 - dioramaRotationX) * 0.03;
      }

      dioramaGroup.rotation.y = dioramaRotationY;
      dioramaGroup.rotation.x = dioramaRotationX;

      // Lantern swinging
      lanternL.rotation.z = Math.sin(elapsedTime * 1.5) * 0.08;
      lanternR.rotation.z = Math.sin(elapsedTime * 1.5 + Math.PI) * 0.08;

      // Neon sign flickering
      if (neonSign) {
        const time = elapsedTime;
        let neonOpacity = 0.8 + Math.sin(time * 8.0) * 0.15;
        if (Math.random() > 0.97) {
          neonOpacity = 0.1 + Math.random() * 0.3; // sudden drop/flicker
        }
        (neonSign.material as THREE.MeshBasicMaterial).opacity = neonOpacity;
      }

      // AI Barista animations
      if (baristaGroup) {
        baristaHead.position.y = 1.05 + Math.sin(elapsedTime * 3.0) * 0.03;
        baristaRing.rotation.z = elapsedTime * 2.0;
        baristaRing.rotation.y = elapsedTime * 1.0;

        if (baristaGlitchTimeRef.current > 0) {
          baristaGlitchTimeRef.current -= 0.05;
          const jitter = Math.sin(elapsedTime * 60) * 0.08;
          baristaGroup.scale.set(1 + jitter, 1 - jitter, 1 + jitter);
          baristaHead.position.x = jitter * 0.5;
          
          if (baristaGlitchTimeRef.current <= 0) {
            baristaGroup.scale.set(1, 1, 1);
            baristaHead.position.x = 0;
          }
        }
      }

      // Animate active steam vents (drifting & fading)
      for (let i = activeVents.length - 1; i >= 0; i--) {
        const vent = activeVents[i];
        vent.position.x += vent.userData.vx;
        vent.position.y += vent.userData.vy;
        vent.position.z += vent.userData.vz;
        
        vent.scale.x += vent.userData.scaleSpeed;
        vent.scale.y += vent.userData.scaleSpeed;
        vent.scale.z += vent.userData.scaleSpeed;
        
        (vent.material as THREE.MeshBasicMaterial).opacity -= vent.userData.decay;
        
        if ((vent.material as THREE.MeshBasicMaterial).opacity <= 0) {
          dioramaGroup.remove(vent);
          (vent.material as THREE.Material).dispose();
          vent.geometry.dispose();
          activeVents.splice(i, 1);
        }
      }

      // Coffee filling animation
      if (coffeeFillProgressRef.current < 1.0) {
        coffeeFillProgressRef.current += 0.01;
        if (mug2LiquidMesh) {
          mug2LiquidMesh.scale.y = coffeeFillProgressRef.current;
          mug2LiquidMesh.position.y = 0.02 + coffeeFillProgressRef.current * 0.08;
        }
      }

      // Holographic elements bobbing and flickering (only in directory mode)
      if (modeRef.current === "directory" && headerMesh && nodeWeb && nodeAI && nodeApp && laserRoot && laserWeb && laserAI && laserApp && lightBeam) {
        const wave = Math.sin(elapsedTime * 2.0);
        const bobOffset = wave * 0.04;
        
        headerMesh.position.y = 4.3 + bobOffset;
        nodeWeb.position.y = 3.2 + Math.sin(elapsedTime * 2.0 + 0.5) * 0.03;
        nodeAI.position.y = 3.2 + Math.sin(elapsedTime * 2.0 + 1.0) * 0.03;
        nodeApp.position.y = 3.2 + Math.sin(elapsedTime * 2.0 + 1.5) * 0.03;

        // Update laser lines positions to match bobbing nodes
        const rootPos = laserRoot.geometry.attributes.position.array as Float32Array;
        rootPos[1] = headerMesh.position.y - 0.48; // Y of p1 (header bottom)
        laserRoot.geometry.attributes.position.needsUpdate = true;

        const webPos = laserWeb.geometry.attributes.position.array as Float32Array;
        webPos[4] = nodeWeb.position.y + 0.21; // Y of p2 (web top)
        laserWeb.geometry.attributes.position.needsUpdate = true;

        const aiPos = laserAI.geometry.attributes.position.array as Float32Array;
        aiPos[4] = nodeAI.position.y + 0.21; // Y of p2 (ai top)
        laserAI.geometry.attributes.position.needsUpdate = true;

        const appPos = laserApp.geometry.attributes.position.array as Float32Array;
        appPos[4] = nodeApp.position.y + 0.21; // Y of p2 (app top)
        laserApp.geometry.attributes.position.needsUpdate = true;

        // Hologram flickering opacity
        const flicker = 0.85 + Math.sin(elapsedTime * 30.0) * 0.06 * Math.random();
        (headerMesh.material as THREE.MeshBasicMaterial).opacity = flicker;
        (nodeWeb.material as THREE.MeshBasicMaterial).opacity = flicker * 0.9;
        (nodeAI.material as THREE.MeshBasicMaterial).opacity = flicker * 0.9;
        (nodeApp.material as THREE.MeshBasicMaterial).opacity = flicker * 0.9;
        
        lightBeam.rotation.y = elapsedTime * 0.25;
        lightBeam.scale.x = 1.0 + Math.sin(elapsedTime * 10) * 0.01;
      }

      // Define camera targets depending on start state & space mode
      let targetCameraZ = 85;
      let targetCameraY = 30;
      const targetLookAt = new THREE.Vector3(0, 0.4, 0);

      const rotateVector = (v: THREE.Vector3, rotX: number, rotY: number) => {
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);

        // Rotate around X-axis
        const y1 = v.y * cosX - v.z * sinX;
        const z1 = v.y * sinX + v.z * cosX;

        // Rotate around Y-axis
        const x2 = v.x * cosY + z1 * sinY;
        const z2 = -v.x * sinY + z1 * cosY;

        return new THREE.Vector3(x2, y1, z2);
      };

      if (isStartedRef.current) {
        if (isInsideShopRef.current) {
          // Relative camera coordinates (eye-level behind counter looking outward at the cups)
          const relativeCam = new THREE.Vector3(
            -0.1 + mouseX * 0.2, 
            0.45 - mouseY * 0.15, 
            -0.3
          );
          const relativeLook = new THREE.Vector3(0.0, 0.1, 1.2);

          // Apply 3D diorama rotation coordinates to stay locked inside
          const worldCam = rotateVector(relativeCam, dioramaRotationX, dioramaRotationY);
          const worldLook = rotateVector(relativeLook, dioramaRotationX, dioramaRotationY);

          targetCameraZ = worldCam.z;
          targetCameraY = worldCam.y;
          targetX = worldCam.x;
          targetLookAt.copy(worldLook);
        } else if (modeRef.current === "directory") {
          targetCameraZ = 10.8;
          targetCameraY = 3.1 - mouseY * 1.2;
          targetX = -2.4 + mouseX * 1.2;
          targetLookAt.set(-2.6, 1.2, 2.0);
        } else {
          // channel mode
          targetCameraZ = 10.8;
          targetCameraY = 2.5 - mouseY * 1.2;
          targetX = 2.4 + mouseX * 1.2;
          targetLookAt.set(2.6, 0.8, 1.8);
        }
      } else {
        targetX = Math.sin(elapsedTime * 0.08) * 8;
      }

      // Smooth camera interpolation
      const currentLerpFactor = isInsideShopRef.current ? (isDragging ? 1.0 : 0.08) : 0.035;
      camera.position.z += (targetCameraZ - camera.position.z) * currentLerpFactor;
      camera.position.y += (targetCameraY - camera.position.y) * currentLerpFactor;
      camera.position.x += (targetX - camera.position.x) * currentLerpFactor;
      
      currentLookAt.lerp(targetLookAt, currentLerpFactor);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      sound.stopAmbientHum();
      
      canvas.removeEventListener("mouseenter", handleMouseEnter);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("exit-shop-interior", handleExitShop);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
      resizeObserver.disconnect();

      document.body.style.cursor = "default";

      if (videoElement) {
        videoElement.pause();
        videoElement.remove();
      }

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 h-full w-full bg-transparent overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full cursor-grab active:cursor-grabbing" />
      
      {/* Overlay Exit Button */}
      <AnimatePresence>
        {isInside && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={() => {
              window.dispatchEvent(new CustomEvent("exit-shop-interior"));
            }}
            className="absolute top-24 right-8 z-50 px-6 py-2.5 rounded-xl border border-rose-500/30 bg-rose-950/45 text-rose-400 font-mono text-[10px] font-bold tracking-widest uppercase cursor-pointer hover:bg-rose-500/20 hover:text-white hover:shadow-[0_0_15px_rgba(244,63,94,0.3)] transition-all duration-300 pointer-events-auto"
          >
            [EXIT SHOP INTERIOR]
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

