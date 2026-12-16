import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/m/mprx16b_w.css';
import '../../css/o/oeqeszh2i.css';
import '../../css/y/y_2pvwm9a.css';
import '../../css/m/m6to1e9fh.css';
import '../../css/o/ov7993b-z.css';
import '../../css/r/rie35gzxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGSPhSf01j" cx="8.74" cy="7.83" r="20.56" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="mprx16b_w wm-shadow"/><path fill="url(#SVGSPhSf01j)" class="oeqeszh2i wm-k"/><path fill="url(#SVGDCUexbkg)" class="wm-a y_2pvwm9a"/><path class="m6to1e9fh wm-shine"/><path class="ov7993b-z wm-deco"/><path class="rie35gzxy wm-deco"/></g>`,
		"fallback": "withicons-rangoli:drafting-compass",
	});
}

export default Component;
