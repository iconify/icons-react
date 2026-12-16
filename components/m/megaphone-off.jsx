import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/r/rwj_x0dby.css';
import '../../css/h/h0umzdv8a.css';
import '../../css/i/i8icc8rye.css';
import '../../css/v/vu7p46r5o.css';
import '../../css/d/d2_frsbri.css';
import '../../css/p/p_62z4b5v.css';
import '../../css/h/h1wrg5rty.css';
import '../../css/s/sv8u6gyjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWIPAFndQ" x1="10" x2="14" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="rwj_x0dby wm-k"/><path class="h0umzdv8a wm-s"/><path class="i8icc8rye wm-deco"/><path fill="url(#SVGWIPAFndQ)" class="vu7p46r5o wm-k"/><path class="d2_frsbri wm-s"/><path class="p_62z4b5v wm-shadow"/><path class="h1wrg5rty wm-shine"/><path class="sv8u6gyjb wm-shine"/></g>`,
		"fallback": "withicons-valentine:megaphone-off",
	});
}

export default Component;
