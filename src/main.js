import './index.css';
import './components/loader.js';
import './components/clock.js';
import './components/header.js';
import './components/flipPad.js';
import './components/doors.js';
import './components/story.js';
import './components/dialogs.js';
import './components/talkForm.js';
import './components/theme.js';
import './components/cable.js';
import './components/playMode.js';
import './components/physics.js';
import { show } from './components/rooms.js';
import { onScroll } from './components/scroll.js';

if (location.hash.startsWith('#/')) show(location.hash.slice(2));
onScroll();
