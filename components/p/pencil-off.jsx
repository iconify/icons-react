import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/h/h32apsb0c.css';
import '../../css/h/h0umzdv8a.css';
import '../../css/u/uvd3pccan.css';
import '../../css/t/tjqcd76_u.css';
import '../../css/d/d2_frsbri.css';
import '../../css/c/cs-y5g9vr.css';
import '../../css/x/xj3dnjjmw.css';
import '../../css/w/w6x8ekb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWIPAFndQ" x1="10" x2="14" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="h32apsb0c wm-k"/><path class="h0umzdv8a wm-s"/><path class="uvd3pccan wm-deco"/><path fill="url(#SVGWIPAFndQ)" class="tjqcd76_u wm-k"/><path class="d2_frsbri wm-s"/><path class="cs-y5g9vr wm-shadow"/><path class="wm-shine xj3dnjjmw"/><path class="w6x8ekb4g wm-shine"/></g>`,
		"fallback": "withicons-valentine:pencil-off",
	});
}

export default Component;
