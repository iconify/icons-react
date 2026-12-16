import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/n/nv2h1vbxp.css';
import '../../css/h/h0umzdv8a.css';
import '../../css/s/styg9zb6c.css';
import '../../css/r/rni8epbir.css';
import '../../css/d/d2_frsbri.css';
import '../../css/i/ib6dio5sq.css';
import '../../css/a/at5j3y_9w.css';
import '../../css/u/uprdd5b6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWIPAFndQ" x1="10" x2="14" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="nv2h1vbxp wm-k"/><path class="h0umzdv8a wm-s"/><path class="styg9zb6c wm-deco"/><path fill="url(#SVGWIPAFndQ)" class="rni8epbir wm-k"/><path class="d2_frsbri wm-s"/><path class="ib6dio5sq wm-shadow"/><path class="at5j3y_9w wm-shine"/><path class="uprdd5b6q wm-shine"/></g>`,
		"fallback": "withicons-valentine:music-off",
	});
}

export default Component;
