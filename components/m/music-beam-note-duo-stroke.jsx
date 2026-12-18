import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pz836ibuu.css';
import '../../css/w/wcxfyobvr.css';
import '../../css/d/d6c7fgbua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pz836ibuu"/><path class="wcxfyobvr"/><path class="d6c7fgbua"/>`,
		"fallback": "pikaicons:music-beam-note-duo-stroke",
	});
}

export default Component;
