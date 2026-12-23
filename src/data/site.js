// Text and values used around the site. Project text is in projects.js.
export const EMAIL = 'darshan.live0205@gmail.com';

// words on the flip pad
export const PAD = ['VR games', 'Safety training', 'Multiscreen', 'Virtual labs', '360° tours'];

// the four doors. peek and lens are project ids
export const ROOMS = [
  { id: 'vr-games', name: 'VR Games', title: 'VR Games & Music', color: '#12535c', peek: 'vadya-sangeet-vr', lens: 'tool-spin-vr',
    lead: 'Physics-driven play for standalone headsets, with controllers or bare hands.' },
  { id: 'multiscreen', name: 'Multiscreen', title: 'Multiscreen Installations', color: '#2c4a94', peek: 'mars-terraforming', lens: 'make-your-planet',
    lead: 'A touch console below, a live planet above. Two screens kept in sync by one Unity build.' },
  { id: 'safety', name: 'Safety Training', title: 'Safety Training', color: '#c07412', peek: 'topsoe-vr', lens: 'drone-control-vr',
    lead: 'Simulations where people can make the mistake, see what happens and try again without the risk.' },
  { id: 'education', name: 'Education & Tours', title: 'Education & Tours', color: '#9c3a4c', peek: 'kec-virtual-tour', lens: 'chemistry-atom-vr',
    lead: 'Labs, lessons and 360° places that are easier to understand from the inside.' },
];

// timeline
export const STORY = [
  { big: 'Now', when: 'Present', title: 'Unity 3D & VR developer', org: 'Moxmind Interactive, Rajkot', glow: '#f2a81d',
    pts: ['VR apps for Oculus Quest and PICO, with controller and hand-tracking input.', 'Multiscreen setups that keep content in sync across displays and resolutions.', 'SDK work with AVPro Video, PICO, Upano and DOTween, plus multiplayer in Photon PUN.'] },
  { big: '2022', when: 'May 2022', title: 'Joined Moxmind Interactive', org: 'Unity developer', glow: '#2f9b94',
    pts: ['The start of 4+ years of building VR applications, simulations and multiscreen installations in Unity.'] },
  { big: 'B.E.', when: 'Degree', title: 'B.E. in Computer Engineering', org: 'Darshan Institute of Engineering and Technology, Rajkot', glow: '#4a74c9',
    pts: ['Software engineering, object-oriented programming, data structures and computer graphics.'] },
  { big: 'HSC', when: 'Higher secondary', title: 'Higher Secondary, Science', org: 'Shree Shubham Higher Secondary School, Rajkot', glow: '#c9566a', pts: [] },
  { big: 'SSC', when: 'Secondary', title: 'Secondary School', org: 'Shree Shubham School, Rajkot', glow: '#e08a2c', pts: [] },
];

// skill card
export const SKILLS = [['Unity 3D & 2D', 95], ['XR Interaction Toolkit', 95], ['C# scripting', 94], ['Hand tracking', 92], ['Multiscreen sync', 90], ['Photon PUN', 85]];
