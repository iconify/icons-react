import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/p/pryt1ibhz.css';
import '../../css/o/onr85cc_a.css';
import '../../css/k/kbesa7bfb.css';
import '../../css/q/qn3xuzs8b.css';
import '../../css/t/tplstk2wn.css';
import '../../css/h/hfwb-j07r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWIPAFndQ" x1="10" x2="14" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="pryt1ibhz wm-k"/><path class="onr85cc_a wm-deco"/><path fill="url(#SVGWIPAFndQ)" class="kbesa7bfb wm-k"/><path class="qn3xuzs8b wm-shadow"/><path class="tplstk2wn wm-shine"/><path class="hfwb-j07r wm-shine"/></g>`,
		"fallback": "withicons-valentine:pretzel",
	});
}

export default Component;
