# Implementation status

Updated 2026-11-28. Phase 1 of the master prompt.

## Live now

- Existing site, routes, Orbit Bench, lessons, AstroBot local tutor, quantum lab, swarm, spacecraft operations, exoplanets, advanced topic list.
- `/research/program` and the eight division routes, plus Mars InSight notes, Roadster notes, batteries, navigation, projects, and the admin draft desk.
- Rocket equation calculator on `/research/space-propulsion`: Δv = ve ln(m0/mf). Inputs are checked in the page. This is the ideal rocket equation, not a vehicle design.

## Not built, and not faked

- Supabase, pgvector, and RAG retrieval.
- Qiskit, PennyLane, DFT, LAMMPS, ROS 2, Gazebo, MuJoCo.
- Horizons live Roadster telemetry.
- InSight 3D entry simulator.
- Server image upload, content publish, rollback API, or xAI image generation.
- Automatic publication. Default remains manual, and there is no publish button that writes the site.

## Stack decision

The prompt prefers Next.js and FastAPI. That rewrite was not done. It would replace the working site. New work stays inside the Vite app.
