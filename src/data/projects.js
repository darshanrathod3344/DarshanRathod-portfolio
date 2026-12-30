// All project text lives here. Edit this file to change a project.
// video: file in public/videos (plays in the details popup). Leave '' if there is none.
// clip:  short silent loop shown on the card. Leave '' to show the image.
// link:  optional { label, url }, shown as a button in the details popup.
// frame: 'monitor' (wide), 'lens' (square headset capture) or 'dual' (two stacked screens).
export const PROJECTS = [
  {
    "id": "tool-spin-vr",
    "room": "vr-games",
    "title": "Tool Spin VR – Puzzle Park",
    "category": "VR Puzzle & Arcade Game",
    "stat": "100+ Levels",
    "frame": "monitor",
    "image": "images/tool-spin-vr.webp",
    "link": { "label": "View on Meta Quest", "url": "https://www.meta.com/en-gb/experiences/tool-spin-vr-puzzle-park/25899262016409976/" },
    "clip": "",
    "video": "",
    "short": "Immersive VR puzzle game with physics-based gameplay, simple one-tap controls, 100+ dynamic levels, coin rewards, and VR amusement-park rides.",
    "full": "An engaging Virtual Reality puzzle experience designed around intuitive one-tap physics mechanics. Players progress through over 100 handcrafted stages packed with dynamic obstacles, precision timing challenges, coin reward unlocks, and thrilling VR amusement-park-style rides.",
    "tags": [
      "Unity 3D",
      "XR Toolkit",
      "VR Physics"
    ],
    "highlights": [
      "Built physics-based VR puzzle gameplay with effortless one-tap controls",
      "Designed and implemented 100+ progressive levels with dynamic obstacles and precision mechanics",
      "Added coin reward economy, level unlocking flow, and VR amusement-park rides for high player engagement",
      "Optimized draw calls and frame pacing for comfortable standalone VR headset play"
    ]
  },
  {
    "id": "vr-music-experience",
    "room": "vr-games",
    "title": "VR Music Experience – Virtual Instrument Interaction",
    "category": "VR Music & Hand Tracking",
    "stat": "7 Instruments",
    "frame": "lens",
    "image": "images/vr-music-experience.webp",
    "clip": "clips/vr-music-experience.mp4",
    "video": "videos/vr-music-experience.mp4",
    "short": "Immersive VR music application showcasing 7 traditional Indian classical instruments with natural VR hand tracking and realistic physics-based audio interaction.",
    "full": "A cultural Virtual Reality music experience celebrating traditional Indian classical instruments. Powered by VR hand tracking and realistic physics collision response, users naturally hold, strike, and pluck 7 authentic instruments with real-world playing techniques and sound fidelity.",
    "tags": [
      "VR Hand Tracking",
      "Physics Audio",
      "Unity 3D"
    ],
    "highlights": [
      "Integrated natural VR hand tracking allowing users to hold and play 7 traditional Indian classical instruments",
      "Built realistic physics-driven strike and pluck detection mimicking authentic playing techniques",
      "Synchronized responsive acoustic sound systems with hand velocity and contact points",
      "Crafted an atmospheric, culturally rich virtual concert environment optimized for VR headsets"
    ]
  },
  {
    "id": "mars-terraforming",
    "room": "multiscreen",
    "title": "Mars Terraforming",
    "category": "Dual-Screen Interactive Simulation",
    "stat": "Dual-Screen Sync",
    "frame": "dual",
    "image": "images/mars-terraforming.webp",
    "clip": "clips/mars-terraforming.mp4",
    "video": "videos/mars-terraforming.mp4",
    "short": "Dual-screen interactive Mars terraforming simulation in Unity with custom shader effects and a touch interface synced live to a projected Mars globe.",
    "full": "An interactive museum-grade dual-screen installation built in Unity. Users adjust planetary atmosphere, temperature, and biosphere parameters on a touch control station while watching real-time custom shader transformations synchronize live across a projected Mars globe.",
    "tags": [
      "Multiscreen Sync",
      "Custom Shaders",
      "Touch UI"
    ],
    "highlights": [
      "Built a synchronized dual-screen Unity architecture driving touch UI and projected globe displays in real time",
      "Created custom shader effects visualizing live atmospheric, water, and vegetation shifts on Mars",
      "Implemented interactive game mechanics including parameter balancing, hints, quick resets, and result visuals",
      "Engineered reliable continuous-run stability for exhibition and public interactive setups"
    ]
  },
  {
    "id": "make-your-planet",
    "room": "multiscreen",
    "title": "Make Your Planet",
    "category": "Dual-Screen Educational Experience",
    "stat": "Live Shaders",
    "frame": "dual",
    "image": "images/make-your-planet.webp",
    "clip": "clips/make-your-planet.mp4",
    "video": "videos/make-your-planet.mp4",
    "short": "Dual-screen educational planet-design experience with interactive touch sliders, real-time shader visual feedback, and habitability outcome animations.",
    "full": "A hands-on dual-screen educational experience letting learners design their own custom planet. Interactive sliders dynamically reshape surface and atmospheric properties through real-time shaders, validating planetary habitability with responsive success and failure feedback animations.",
    "tags": [
      "Unity 3D",
      "Shaders",
      "Touch Controls"
    ],
    "highlights": [
      "Built a dual-screen educational planet builder in Unity with approachable touch controls",
      "Developed responsive interactive sliders tied directly to real-time shader-based surface and sky visuals",
      "Implemented habitability rule engine with clear success and failure feedback animations",
      "Tuned UI readability and tactile feedback for multi-user educational environments"
    ]
  },
  {
    "id": "topsoe-vr",
    "room": "safety",
    "title": "TopsoeVR – Safety Training",
    "category": "Enterprise VR & Windows Training",
    "stat": "5 VR Modules",
    "frame": "monitor",
    "image": "images/topsoe-vr.webp",
    "clip": "clips/topsoe-vr.mp4",
    "video": "videos/topsoe-vr.mp4",
    "short": "Full industrial site safety training application for VR & Windows featuring 5 interactive modules, hazard detection, highlighting, teleportation, and climbing.",
    "full": "A comprehensive industrial safety training simulator deployed on both VR headsets and Windows desktops. Comprises 5 scenario-based training modules where trainees inspect industrial environments, identify safety hazards, climb structures, and follow guided safety protocols.",
    "tags": [
      "Oculus Quest",
      "XR Toolkit",
      "Windows"
    ],
    "highlights": [
      "Engineered 5 complete interactive industrial site safety training modules for VR and Windows",
      "Implemented core XR interactions: hazard detection, interactive object highlighting, teleportation, and climbing mechanics",
      "Built scenario-based workflows guiding trainees to spot hazards and execute proper safety procedures",
      "Designed intuitive 3D world-space inspection checklists and responsive feedback systems"
    ]
  },
  {
    "id": "industrial-safety-vr",
    "room": "safety",
    "title": "Industrial Safety Training VR Simulation",
    "category": "Enterprise VR Safety Simulation",
    "stat": "Meta Quest 3",
    "frame": "lens",
    "image": "images/industrial-safety-vr.webp",
    "clip": "clips/industrial-safety-vr.mp4",
    "video": "videos/industrial-safety-vr.mp4",
    "short": "Large-scale Unity VR safety training for oil & gas, energy, natural gas, and railways with hazard detection, emergency response, and Quest 3 tuning.",
    "full": "A large-scale Unity Virtual Reality safety training simulation covering oil & gas, energy, natural gas, and railway industries, featuring hazard detection, emergency response workflows, assessments, and 3D performance optimization for stable FPS on Meta Quest 3.",
    "tags": [
      "Meta Quest 3",
      "VR Safety",
      "3D Optimization"
    ],
    "highlights": [
      "Developed a large-scale Unity VR safety training simulation for oil & gas, energy, natural gas, and railway industries",
      "Implemented hazard detection, emergency response, interactive objects, and realistic workplace safety scenarios",
      "Developed interactive training workflows, challenges, and assessments to improve hazard awareness and workforce preparedness",
      "Optimized large-scale 3D environments, assets, and rendering performance for stable FPS on Meta Quest 3"
    ]
  },
  {
    "id": "drone-control-vr",
    "room": "safety",
    "title": "Drone Control Training VR Simulation",
    "category": "VR Flight Training Simulation",
    "stat": "VR Flight Sim",
    "frame": "monitor",
    "image": "images/drone-control-vr.webp",
    "clip": "",
    "video": "",
    "short": "Unity-based VR drone training simulation with physics-based flight mechanics, interactive flight missions, quizzes, and real-time assessments.",
    "full": "A Unity-based Virtual Reality drone training simulation built for beginners to learn safe, realistic drone operation using physics-based flight mechanics, structured flight missions, challenges, quizzes, and real-time assessment feedback.",
    "tags": [
      "Unity VR",
      "Flight Physics",
      "VR Training"
    ],
    "highlights": [
      "Developed a Unity-based VR drone training simulation for beginners to learn safe and realistic drone operation",
      "Implemented physics-based flight mechanics including takeoff, landing, altitude control, navigation, and maneuvering",
      "Developed interactive flight missions, challenges, quizzes, and assessments with real-time feedback",
      "Integrated VR interactions and realistic 3D environments for an immersive, risk-free drone training experience"
    ]
  },
  {
    "id": "chemistry-atom-vr",
    "room": "education",
    "title": "Chemistry Atom Structure VR",
    "category": "Educational VR Science App",
    "stat": "3D Atom Lab",
    "frame": "monitor",
    "image": "images/chemistry-atom-vr.webp",
    "clip": "clips/chemistry-atom-vr.mp4",
    "video": "videos/chemistry-atom-vr.mp4",
    "short": "Immersive VR chemistry app for exploring atomic structures with grab-based element selection, 3D proton/neutron/electron inspection, and Scriptable Objects.",
    "full": "An interactive Virtual Reality chemistry laboratory built to help students visualize atomic theory in 3D space. Learners grab and select chemical elements to inspect orbiting electrons, protons, and neutrons up close, backed by clean Scriptable Object data architecture.",
    "tags": [
      "Unity VR",
      "Scriptable Objects",
      "Grab Mechanics"
    ],
    "highlights": [
      "Designed grab-based VR element selection to explore 3D atomic models interactively",
      "Visualized proton, neutron, and electron shell details clearly inside immersive 3D space",
      "Added smooth teleportation locomotion for comfortable movement across the virtual lab",
      "Structured element datasets using Unity Scriptable Objects for clean, scalable data management"
    ]
  },
  {
    "id": "virtual-chemistry-lab",
    "room": "education",
    "title": "Virtual Chemistry Lab",
    "category": "Educational VR Science Lab",
    "stat": "JSON & Free Lab",
    "frame": "lens",
    "image": "images/virtual-chemistry-lab.webp",
    "clip": "clips/virtual-chemistry-lab.mp4",
    "video": "videos/virtual-chemistry-lab.mp4",
    "short": "Immersive VR chemistry lab with teacher-customizable JSON experiments, Liquid Volume simulation, step-by-step controls, and Free Lab mode.",
    "full": "An immersive Virtual Reality chemistry laboratory set up with 3D lab equipment, dynamic lighting, Liquid Volume chemical simulations, and a JSON-based experiment authoring workflow for teachers alongside guided student experiments and Free Lab exploration.",
    "tags": [
      "Unity VR",
      "Liquid Volume",
      "JSON Authoring"
    ],
    "highlights": [
      "Set up 3D laboratory objects, lighting, and interactive UI to create an immersive virtual chemistry lab experience",
      "Developed teacher tools to create, customize, and save experiments in JSON format with chemical compatibility checks and step-sequence management",
      "Implemented step-by-step experiment instructions with interactive controls so students can perform and progress through each step",
      "Integrated a Liquid Volume package to simulate chemical liquids and volumes, plus a Free Lab mode for independent exploration"
    ]
  },
  {
    "id": "building-virtual-tour",
    "room": "education",
    "title": "Building Virtual Tour",
    "category": "360° VR Campus Tour",
    "stat": "360° Hotspots",
    "frame": "monitor",
    "image": "images/building-virtual-tour.webp",
    "clip": "clips/building-virtual-tour.mp4",
    "video": "videos/building-virtual-tour.mp4",
    "short": "Immersive VR campus tour application powered by the Upano plugin for smooth 360° hotspot transitions, interactive maps, and simple controller navigation.",
    "full": "An intuitive 360-degree Virtual Reality campus tour designed for effortless exploration across campus locations. Built using the Upano plugin, it provides crisp panoramic transitions, interactive mini-maps, informative location hotspots, and accessible VR controller navigation.",
    "tags": [
      "Upano Plugin",
      "360° VR",
      "Interactive Maps"
    ],
    "highlights": [
      "Integrated the Upano plugin for seamless 360° panoramic scenes and interactive VR hotspots",
      "Built smooth controller-based point-and-select navigation suitable for first-time VR visitors",
      "Designed interactive campus maps and detailed location info views linked directly to hotspots",
      "Optimized panoramic media streaming for fast transitions and crisp visual clarity"
    ]
  },
  {
    "id": "digital-drs-vr",
    "room": "education",
    "title": "Digital DRS Experience",
    "category": "Interactive VR Experience",
    "stat": "VR Recycling Sim",
    "frame": "monitor",
    "image": "images/digital-drs-vr.webp",
    "clip": "clips/digital-drs-vr.mp4",
    "video": "videos/digital-drs-vr.mp4",
    "short": "Interactive VR recycling experience demonstrating plastic bottle return stages, character animations, and a simulated UPI/mobile refund flow.",
    "full": "An interactive Virtual Reality Deposit Return System (DRS) experience built in Unity with intuitive VR UI, 3D environmental assets, character animations, and end-to-end plastic bottle recycling mechanics including a simulated UPI ID and mobile number refund workflow.",
    "tags": [
      "Unity VR",
      "VR UI",
      "Character Anim"
    ],
    "highlights": [
      "Designed and implemented an intuitive VR UI integrated with 3D models and environmental assets for an immersive recycling experience",
      "Developed interactive VR mechanics and logic demonstrating the different stages of plastic bottle recycling",
      "Integrated multiple character animations to enhance realism and user engagement",
      "Implemented a simulated refund system allowing users to enter their UPI ID or mobile number to understand the bottle return and refund process"
    ]
  }
];
