# Polar Drift / Arctic Explorer

A local 3D penguin exploration game in `C:\local\artic-explorer`. The original `C:\local\abyssal-garden` remains unchanged.

## Start or update

Play the hosted build at **https://crisipix.github.io/artic-explorer/** once the Pages workflow deploys.
Every push to `main` runs the build and regression tests and deploys through GitHub Actions.
In repository Settings > Pages, select **GitHub Actions** as the source; leave custom domain empty.
Local and hosted saves are separate because browser storage belongs to each site origin.

Production: `npm ci`, `npm run check`, `npm test`, `npm run build`.
Preview the repository path with `npm run preview` at http://127.0.0.1:4176/artic-explorer/.
Run `node hosted-smoke.mjs` to check the production bundle. The [mobile rollout](plans/MOBILE-ROADMAP.md) tracks the phased migration.

To install on a phone, open the hosted link and use the browser's Install/Add to Home Screen menu. On iPhone, use Safari's Share > Add to Home Screen. After the help screen says **Ready for offline play**, the game can reload offline. Updates replace only this game's downloaded files and preserve saves. Installation UI and fullscreen behavior depend on the browser. Clearing site data removes offline files and saves.

Additional checks: `node mobile-smoke.mjs` tests real emulated touch input; `node pwa-smoke.mjs` tests offline reload and worker updates with saved progress.

Use **Compact HUD** during play to hide the expedition and field-note panels while keeping health visible. Choose **More options** to reveal the bottom home, sound, and fullscreen controls. Use **Fullscreen** during play to fill the display; supported browsers also attempt landscape orientation. Use **Exit fullscreen** to return. When fullscreen is unavailable, normal play still works. A graphics interruption pauses play; after recovery choose Continue exploring. `node viewport-smoke.mjs` checks fullscreen, resizing and actual WebGL context recovery.

In **Pause / help**, choose **Graphics: Auto, Low, or High**. Auto adjusts rendering resolution when sustained frame timing changes; Low favors smoother play and High favors sharpness. The choice is saved separately from game progress. Device performance and installation still need testing on physical Android and iOS phones; browser emulation is not a hardware benchmark.

Double-click **Start-Explorer.cmd**, keep the terminal open, and visit **http://localhost:4173** in Chrome or Edge. If the server is already running, refresh the game with **Ctrl+F5** to load this update.

Alternatively:

```powershell
cd C:\local\artic-explorer
npm install
npm start
```

Node.js 20 or newer and WebGL 2 hardware acceleration are required. After installation the game works offline through its local server. Stop with Ctrl+C. Do not open index.html directly.

## Controls

- **Move the mouse** to steer: cursor left/right turns; cursor above/below the middle aims up/down. Center the cursor to swim level.
- Hold **W** or the **right mouse button** to swim in the aimed direction. Release to stop propelling. S moves backward; A/D strafe.
- **Left-click a fish** to eat it when within 9 meters and unobstructed. Silver anchovies are worth 1 point, rose salmon 2 points, and glowing lanternfish 3 points. Fish respawn after 22 seconds. You cannot eat through ice or wreck structures.
- **Shift** boosts swimming speed to escape predators.
- **Space** jumps on ice or climbs a nearby iceberg when at the surface. Walk off ice to enter the water.
- **P** / top buttons switch poles. **R** returns to safe starting ice. **Esc** pauses.
- Mouse wheel adjusts camera distance. Arrow keys are an alternative for turning and adjusting swim pitch.
- Touch: drag the lower-left joystick up/down for forward/backward and left/right to strafe. Push it to the outer edge in any direction to auto-activate turbo; ease inward or release to stop turbo. Touch the open ocean with another finger to aim (upper screen rises, lower screen dives). The Boost button remains available. Use Fish to eat the nearest reachable fish while steering, or tap a fish directly. Use Climb at the surface. Steering drags do not eat fish. Landscape gives more room, and portrait remains playable.

## Fish, levels, and survival

The tracker records total fish eaten. Every **10 fish** earns another level. Eating also restores one health point, up to three. Levels are milestones; they do not change movement speed or predator difficulty.

Polar bears patrol Arctic ice. Seals and killer whales patrol and chase in their habitats. Red dots on the map mark predators; an on-screen warning appears during pursuit. Shift lets you outswim them. Contact costs one health point, followed by four seconds of recovery protection. Losing all health returns you to starting ice with full health and six seconds of protection. Fish totals and levels are retained.

At 10, 20, and 30 fish points, another igloo layer is built at the safe starting ice. The first layer creates the shelter, the second adds a bed and shelf, and the third adds warm lights and small penguin comforts. Walk into the igloo to see its furnished interior. Fish totals, igloo layers, levels, discovery notes, and completed hoops save in this browser's local storage and persist across region switches and reloads. Health and position reset. Clearing browser site data clears your progress.

## Explore

Each polar region contains:

- **Two huge peaceful blue whales** and **two dangerous killer whales**.
- **Two broken shipwrecks**, The Aurora (northwest) and The Endeavour (southeast). Brown rectangles on the map show them. Swim into the open hulls, around the ribs, mast, wheel, and cargo.
- **Twelve hoops** at varied depths, including a route into The Aurora. Pass through the opening to count a hoop; proximity alone does not count. Cleared hoops turn gold. Each hoop counts once per region.
- Completing every hoop in a region resets that region's hoops and awards a large fish prize on an iceberg. The tracker keeps the number of completed ring sets and prizes.
- **Crabs** move along the deep ocean floor. Swim close to a crab garden to add it to your field notes.
- Fish schools, seals, and icebergs. Antarctic colonies have penguins; Arctic ice has polar bears and walruses. Your playable penguin is a fictional northern visitor.
- Icebergs have layered snow, ridges, blue fracture lines, visible horizontal strata, and faceted submerged bases. Distant mountains, drifting clouds, and a warm sun halo frame the surface. Below the surface, rippled sand, pebbles, sponges, sea fans, and moving shafts of polar sunlight add depth. Low graphics reduces decorative detail and light effects for smoother play.
- Seabed rocks use denser faceted meshes with wet shading, the water surface combines broad swell and fine chop highlights, and animals use smoother higher-detail silhouettes. Underwater light shafts fade and shimmer through the water.

The home ice can grow a three-stage igloo from fish milestones. Enter it from the front opening to find a bed, shelf, warm lamps, and comfort items as they unlock. The starting iceberg is safe. Map dots: red = predators, blue = peaceful whales, orange triangle = you; small gold/mint dots = hoops.

## Source and checks

Abyssal Garden was reviewed for its procedural world, underwater rendering, and movement. This is an independent Three.js/WebGL 2 implementation; no original code/assets were copied. Three.js is MIT licensed (node_modules/three/LICENSE).

- `game.js`: rendering, inputs, fish picking, wildlife AI, camera, interface.
- `physics.js`: player movement and iceberg collision.
- `gameplay.js`: progression, fish eligibility, mouse steering, hoop crossing, threat rules.
- `ocean.js`: shipwrecks, whales, and hoop layout.
- `index.html`, `style.css`: interface and controls.
- `server.mjs`: local loopback server (PORT overrides port 4173).

Run **npm test** for regression tests. Run **node browser-smoke.mjs** for headless Edge tests and screenshots; this uses temporary port 4175 and shuts down afterward. Browser tests exercise real fish clicks, mouse-directed dives/rises, level-up, predator rescue, hoop traversal, wreck discovery, saved progress, and pole switching. Explicit `?test` mode exposes test-only scene positioning helpers; normal play does not expose them.

This is stylized gameplay: the play area has a 105-meter radius; ice collision uses circular platforms with tapered bases. Wrecks are open swim-through scenery, and their decorative parts do not block player movement. Predator behavior uses proximity and habitat, without terrain pathfinding. Wildlife behavior is designed for gameplay rather than simulation.

# artic-explorer
