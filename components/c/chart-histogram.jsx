import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/d/d1-nyqbyw.css';
import '../../css/f/fylmc9bxt.css';
import '../../css/h/haebitbxl.css';
import '../../css/d/d75-x4bqs.css';
import '../../css/d/df2vvmq9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGH854iddR" x1="10" x2="14" y1="2.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="d1-nyqbyw wm-k"/><path class="fylmc9bxt wm-deco"/><path class="haebitbxl wm-k"/><path fill="url(#SVGH854iddR)" class="d75-x4bqs wm-k"/><path class="df2vvmq9n wm-shadow"/></g>`,
		"fallback": "withicons-valentine:chart-histogram",
	});
}

export default Component;
