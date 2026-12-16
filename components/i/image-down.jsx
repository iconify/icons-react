import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/n/nj3el9a-q.css';
import '../../css/u/u8ddp2-iq.css';
import '../../css/u/u644gsbmu.css';
import '../../css/q/q2ew4g4ff.css';
import '../../css/g/gqdmyfbmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG6HxgaeIr" cx="7.2" cy="7.02" r="25.33" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="nj3el9a-q wm-shadow"/><path fill="url(#SVG6HxgaeIr)" class="u8ddp2-iq wm-k"/><path class="u644gsbmu wm-k"/><path class="q2ew4g4ff wm-shine"/><path class="gqdmyfbmx wm-s"/></g>`,
		"fallback": "withicons-rangoli:image-down",
	});
}

export default Component;
