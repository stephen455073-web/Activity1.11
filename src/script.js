import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Background gradient (soft aesthetic)
 */
const gradient = new THREE.Color('#141e30')
scene.background = gradient

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()
const matcapTexture = textureLoader.load('textures/matcaps/5.png')
matcapTexture.colorSpace = THREE.SRGBColorSpace

/**
 * Object
 */
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshMatcapMaterial({ matcap: matcapTexture })
const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

// Optional: add a subtle glow sphere behind it for depth
const glowGeometry = new THREE.SphereGeometry(2.5, 64, 64)
const glowMaterial = new THREE.MeshBasicMaterial({
    color: '#1a1a1a',
    transparent: true,
    opacity: 0.15
})
const glow = new THREE.Mesh(glowGeometry, glowMaterial)
scene.add(glow)

/**
 * GUI controls
 */
const params = {
    rotationSpeed: 0.4,
    matcapId: '5'
}

gui.add(params, 'rotationSpeed', 0, 2, 0.01).name('Rotation Speed')

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(2, 1.2, 3)
scene.add(camera)

/**
 * Controls
 */
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true
controls.enablePan = false
controls.maxDistance = 6
controls.minDistance = 1

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.toneMapping = THREE.ACESFilmicToneMapping

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Smooth cube rotation
    cube.rotation.x = elapsedTime * params.rotationSpeed * 0.7
    cube.rotation.y = elapsedTime * params.rotationSpeed

    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()
