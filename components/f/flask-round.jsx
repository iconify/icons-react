import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/h/hj74h3bfy.css';
import '../../css/o/o0yvuo-px.css';
import '../../css/i/iei49qrgb.css';
import '../../css/n/nr-7oqblk.css';
import '../../css/i/i19ty-bht.css';
import '../../css/o/oz8w4acwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGByRoFdXo" x1="10" x2="14" y1="2" y2="22.48" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="hj74h3bfy wm-k"/><path class="o0yvuo-px wm-deco"/><path fill="url(#SVGByRoFdXo)" class="iei49qrgb wm-k"/><path class="nr-7oqblk wm-shadow"/><path class="i19ty-bht wm-shine"/><path class="oz8w4acwq wm-shine"/></g>`,
		"fallback": "withicons-valentine:flask-round",
	});
}

export default Component;
