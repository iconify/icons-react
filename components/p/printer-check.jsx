import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/q/qy33gn6rh.css';
import '../../css/e/ede8y0bbb.css';
import '../../css/q/q5gics82h.css';
import '../../css/y/ysf1pvbwl.css';
import '../../css/l/lbpypyjli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG4GhH1d5B" cx="7.42" cy="9.59" r="21.3" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="qy33gn6rh wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="ede8y0bbb wm-a"/><path fill="url(#SVG4GhH1d5B)" class="q5gics82h wm-k"/><path class="wm-shine ysf1pvbwl"/><path class="lbpypyjli wm-s"/></g>`,
		"fallback": "withicons-rangoli:printer-check",
	});
}

export default Component;
