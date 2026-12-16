import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/f/fpyxiacsa.css';
import '../../css/x/xakl39bur.css';
import '../../css/l/l0av0cb5g.css';
import '../../css/d/dvq3libzz.css';
import '../../css/j/jq2yw1bse.css';
import '../../css/h/h_4769bsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGBjniebRx" cx="6" cy="6.5" r="18" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGhHuxLcsU" x1="3" x2="21" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="fpyxiacsa wm-shadow"/><path fill="url(#SVGBjniebRx)" class="wm-k xakl39bur"/><path class="l0av0cb5g wm-k"/><path class="dvq3libzz wm-shine"/><path stroke="url(#SVGhHuxLcsU)" class="jq2yw1bse wm-s"/><path class="h_4769bsf wm-deco"/></g>`,
		"fallback": "withicons-rangoli:keyboard-off",
	});
}

export default Component;
