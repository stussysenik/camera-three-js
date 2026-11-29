import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { PART_IDS } from "@atelier/contracts";
import type { FinishParameters, PartId, SectionId } from "@atelier/contracts";

export interface SceneCallbacks {
  onLoad: () => void;
  onProgress: (percent: number) => void;
  onError: (message: string) => void;
  onPick: (part: PartId) => void;
}

const PART_OFFSETS: Record<PartId, THREE.Vector3> = {
  Camera_Body: new THREE.Vector3(0, 0, 0),
  Lens_Barrel: new THREE.Vector3(0, -0.1, 0),
  Lens_Glass: new THREE.Vector3(0, -0.17, 0),
  Strap: new THREE.Vector3(0.11, 0, 0),
  Gold_Accent_Ring: new THREE.Vector3(0, -0.24, 0),
};

const OVERVIEW = {
  position: new THREE.Vector3(0.34, -0.52, 0.28),
  target: new THREE.Vector3(0, -0.02, 0.04),
};

const SECTION_VIEWS: Record<SectionId, { position: THREE.Vector3; target: THREE.Vector3 }> = {
  overview: OVERVIEW,
  materials: {
    position: new THREE.Vector3(0.19, -0.31, 0.17),
    target: new THREE.Vector3(0, -0.02, 0.04),
  },
  anatomy: {
    position: new THREE.Vector3(0.44, -0.28, 0.22),
    target: new THREE.Vector3(0, -0.06, 0.04),
  },
  optics: {
    position: new THREE.Vector3(0.11, -0.29, 0.13),
    target: new THREE.Vector3(0, -0.065, 0.04),
  },
  enquire: {
    position: new THREE.Vector3(0.3, -0.45, 0.22),
    target: new THREE.Vector3(0, -0.02, 0.04),
  },
};

function materialsOf(object: THREE.Object3D): THREE.Material[] {
  const found: THREE.Material[] = [];
  object.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    if (Array.isArray(mesh.material)) found.push(...mesh.material);
    else if (mesh.material) found.push(mesh.material);
  });
  return found;
}

export class ViewerScene {
  private readonly container: HTMLElement;
  private readonly callbacks: SceneCallbacks;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(35, 1, 0.001, 10);
  private readonly controls: OrbitControls;
  private readonly parts = new Map<PartId, THREE.Object3D>();
  private readonly bases = new Map<PartId, THREE.Vector3>();
  private readonly meshes: THREE.Mesh[] = [];
  private readonly desiredPosition = OVERVIEW.position.clone();
  private readonly desiredTarget = OVERVIEW.target.clone();
  private readonly observer: ResizeObserver;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private readonly emDefaults = new Map<THREE.Material, number>();
  private pointerStart: { x: number; y: number } | null = null;
  private modelRoot: THREE.Object3D | null = null;
  private section: SectionId = "overview";
  private focused: PartId | null = null;
  private exploded = false;
  private reducedMotion: boolean;
  private frame = 0;
  private disposed = false;

  constructor(container: HTMLElement, callbacks: SceneCallbacks, reducedMotion: boolean) {
    this.container = container;
    this.callbacks = callbacks;
    this.reducedMotion = reducedMotion;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.setAttribute("aria-label", "3D camera viewer");
    container.appendChild(this.renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x44444a, 1.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(0.35, -0.5, 0.8);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xdfe6ff, 1.1);
    fill.position.set(-0.6, -0.2, 0.35);
    this.scene.add(fill);
    const rim = new THREE.DirectionalLight(0xfff0d0, 1.5);
    rim.position.set(0.1, 0.5, -0.6);
    this.scene.add(rim);

    this.camera.position.copy(OVERVIEW.position);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.minDistance = 0.12;
    this.controls.maxDistance = 1.2;
    this.controls.autoRotateSpeed = 0.6;
    this.controls.target.copy(OVERVIEW.target);
    this.controls.update();

    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(container);
    this.resize();

    const canvas = this.renderer.domElement;
    canvas.addEventListener("pointerdown", this.handlePointerDown);
    canvas.addEventListener("pointerup", this.handlePointerUp);
    canvas.addEventListener("webglcontextlost", this.handleContextLost);

    this.animate();
  }

  private handleContextLost = (event: Event) => {
    event.preventDefault();
    this.callbacks.onError("webgl: context lost");
  };

  private handlePointerDown = (event: PointerEvent) => {
    this.pointerStart = { x: event.clientX, y: event.clientY };
  };

  private handlePointerUp = (event: PointerEvent) => {
    if (!this.pointerStart) return;
    const dx = event.clientX - this.pointerStart.x;
    const dy = event.clientY - this.pointerStart.y;
    this.pointerStart = null;
    if (Math.hypot(dx, dy) > 5 || this.meshes.length === 0) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hit = this.raycaster.intersectObjects(this.meshes, false)[0];
    const id = hit?.object.userData.partId as PartId | undefined;
    if (id) this.callbacks.onPick(id);
  };

  private resize() {
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  private animate = () => {
    if (this.disposed) return;
    this.frame = requestAnimationFrame(this.animate);
    const ease = this.reducedMotion ? 1 : 0.09;
    this.camera.position.lerp(this.desiredPosition, ease);
    this.controls.target.lerp(this.desiredTarget, ease);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  load(url: string) {
    const loader = new GLTFLoader();
    loader.load(
      url,
      (gltf) => {
        if (this.disposed) return;
        this.modelRoot = gltf.scene;
        this.scene.add(gltf.scene);
        for (const id of PART_IDS) {
          const node = gltf.scene.getObjectByName(id);
          if (!node) continue;
          this.parts.set(id, node);
          this.bases.set(id, node.position.clone());
          node.traverse((child) => {
            if (!(child as THREE.Mesh).isMesh) return;
            const mesh = child as THREE.Mesh;
            mesh.userData.partId = id;
            this.meshes.push(mesh);
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const mat of mats) {
              if (!mat) continue;
              const standard = mat as THREE.MeshStandardMaterial;
              if (standard.emissive) this.emDefaults.set(mat, standard.emissive.getHex());
            }
          });
        }
        if (this.meshes.length === 0) {
          this.callbacks.onError("model: no meshes found");
          return;
        }
        this.setExploded(this.exploded);
        this.callbacks.onLoad();
      },
      (event) => {
        if (event.total > 0) {
          this.callbacks.onProgress(Math.round((event.loaded / event.total) * 100));
        }
      },
      () => this.callbacks.onError("model: request failed"),
    );
  }

  setSection(section: SectionId) {
    this.section = section;
    const view = SECTION_VIEWS[section];
    this.desiredPosition.copy(view.position);
    this.desiredTarget.copy(view.target);
    this.controls.autoRotate = !this.reducedMotion && !this.focused && section === "overview";
  }

  setFocus(part: PartId | null) {
    this.focused = part;
    if (!part) {
      this.setSection(this.section);
      return;
    }
    const node = this.parts.get(part);
    if (!node) return;
    const center = new THREE.Box3().setFromObject(node).getCenter(new THREE.Vector3());
    this.desiredTarget.copy(center);
    this.desiredPosition
      .copy(center)
      .add(new THREE.Vector3(0.6, -1, 0.5).normalize().multiplyScalar(0.22));
    this.controls.autoRotate = false;
    for (const [id, object] of this.parts) {
      for (const mat of materialsOf(object)) {
        const standard = mat as THREE.MeshStandardMaterial;
        if (!standard.emissive) continue;
        standard.emissive.setHex(id === part ? 0x2a1e08 : (this.emDefaults.get(mat) ?? 0));
      }
    }
  }

  setExploded(exploded: boolean) {
    this.exploded = exploded;
    for (const [id, object] of this.parts) {
      const base = this.bases.get(id);
      if (!base) continue;
      object.position.copy(base);
      if (exploded) object.position.add(PART_OFFSETS[id]);
    }
  }

  setFinish(body: FinishParameters) {
    const color = new THREE.Color(body.color);
    for (const mesh of this.meshes) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        if (!mat || mat.name !== "Luxe_Black_Leather") continue;
        const standard = mat as THREE.MeshStandardMaterial;
        standard.color.copy(color);
        standard.metalness = body.metalness;
        standard.roughness = body.roughness;
        standard.needsUpdate = true;
      }
    }
  }

  setReducedMotion(reduced: boolean) {
    this.reducedMotion = reduced;
    this.controls.autoRotate = !reduced && !this.focused && this.section === "overview";
  }

  reset() {
    this.focused = null;
    this.exploded = false;
    this.setExploded(false);
    this.setFocus(null);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    const canvas = this.renderer.domElement;
    canvas.removeEventListener("pointerdown", this.handlePointerDown);
    canvas.removeEventListener("pointerup", this.handlePointerUp);
    canvas.removeEventListener("webglcontextlost", this.handleContextLost);
    this.controls.dispose();
    if (this.modelRoot) {
      this.modelRoot.traverse((child) => {
        if (!(child as THREE.Mesh).isMesh) return;
        const mesh = child as THREE.Mesh;
        mesh.geometry?.dispose();
      });
    }
    this.renderer.dispose();
    canvas.remove();
  }
}
