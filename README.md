# XS650 Frisco Chop Planner (1979 Yamaha XS650)

An interactive 3D build planner for a black Frisco chop built from a 1979 Yamaha XS650. Single static page (Three.js, procedural geometry, no build step), in the same style as the XS650 engine explorer.

## Build assumptions
- Bike: 1979 Yamaha XS650, assumed the Standard **XS650F** (653 cc SOHC parallel twin, 5-speed, 2F0 frame; frame numbers from 2F0-020101). Shown on the site so it can be corrected.
- Preset: low-mounted 2 gal peanut tank on the backbone, stock-length springer (Moto Iron for XS650), 8 in mini apes, high mid controls, 21 in front spool, stock 18 in rear, TC Bros weld-on hardtail, solo seat, bobbed fender, drag pipes, black finish.
- Stats (rake, trail, wheelbase, seat height, ground clearance) come from a steering-geometry solver seeded with the service-manual values (27°, 115 mm trail, 1,435 mm wheelbase). They are estimates.

## Features
Every bike part is selectable (tap/click) with a spec card (dimensions, material/finish, part numbers where a source lists one, source links). Isolate, X-ray, explode slider, searchable parts list, references page, and a parts garage to swap front end, bars, tank, seat, fender, exhaust, front wheel and rear end live. The warehouse around the bike is decoration and is not selectable.

## Verification rule
verified = two independent sources agree; 1 source = one source; calculated = from the solver; estimate = drawn or assumed. Part numbers are never filled in without a source.

## Files
index.html, app.js (scene, geometry, UI), data.js (specs, sources, garage options), style.css, vendor/ (three.js r-series module build, OrbitControls, BufferGeometryUtils, RoomEnvironment).
