/**
 * THREE.JS VIEWER UTILITIES
 * Funciones compartidas para visualización 3D de modelos STL
 */

export class ThreeViewer {
  static createScene() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);
    return scene;
  }

  static createCamera(width, height) {
    return new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  }

  static createRenderer(width, height) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    return renderer;
  }

  static centerGeometry(geometry) {
    geometry.computeBoundingBox();
    const center = new THREE.Vector3();
    geometry.boundingBox.getCenter(center);
    const mesh = new THREE.Object3D();
    mesh.position.sub(center);
    return mesh;
  }

  static adjustCamera(camera, geometry, width, height) {
    const size = new THREE.Vector3();
    geometry.boundingBox.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);

    const fov = camera.fov * (Math.PI / 180);
    let cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2));
    cameraZ *= 2.0;

    if (size.x > size.y) {
      const aspect = width / height;
      if (aspect < 1) cameraZ = cameraZ / aspect;
    }

    camera.position.z = cameraZ;
  }

  static createDefaultMaterial() {
    return new THREE.MeshPhongMaterial({
      color: 0x4a86e8,
      specular: 0x111111,
      shininess: 200
    });
  }

  static createModalMaterial() {
    return new THREE.MeshPhongMaterial({
      color: 0x61c5d9,
      specular: 0x111111,
      shininess: 100,
      flatShading: false
    });
  }

  static createLights(scene) {
    const ambientLight = new THREE.AmbientLight(0x606060);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    return { ambientLight, directionalLight };
  }

  static calculateDimensions(geometry) {
    geometry.computeBoundingBox();
    const box = geometry.boundingBox;
    return {
      x: Math.abs(box.max.x - box.min.x),
      y: Math.abs(box.max.y - box.min.y),
      z: Math.abs(box.max.z - box.min.z)
    };
  }

  static calculateVolume(geometry) {
    let volume = 0;
    const position = geometry.getAttribute('position');
    if (!position || position.count < 3) return 0.1;

    for (let i = 0; i < position.count; i += 3) {
      const v1 = new THREE.Vector3(position.getX(i), position.getY(i), position.getZ(i));
      const v2 = new THREE.Vector3(position.getX(i + 1), position.getY(i + 1), position.getZ(i + 1));
      const v3 = new THREE.Vector3(position.getX(i + 2), position.getY(i + 2), position.getZ(i + 2));
      const cross = new THREE.Vector3().crossVectors(v2, v3);
      volume += v1.dot(cross) / 6;
    }
    return Math.max(0.1, Math.abs(volume) / 1000);
  }

  static isHollow(geometry, dimensions) {
    const realVolume = this.calculateVolume(geometry);
    const boundingBoxVolume = (dimensions.x * dimensions.y * dimensions.z) / 1000;
    const ratio = realVolume / Math.max(boundingBoxVolume, 0.1);
    return ratio < 0.2;
  }
}
