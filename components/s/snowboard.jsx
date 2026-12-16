import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/k/kqgivhalo.css';
import '../../css/u/ut1nn9buk.css';
import '../../css/e/e7aw0l6xn.css';
import '../../css/b/bup2cre4h.css';
import '../../css/h/haxqgvb8z.css';
import '../../css/i/iirmkyo0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG1JolZczj" cx="7.95" cy="6.85" r="23.42" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="kqgivhalo wm-shadow"/><path fill="url(#SVG1JolZczj)" class="ut1nn9buk wm-k"/><path class="e7aw0l6xn wm-k"/><path class="bup2cre4h wm-deco"/><path fill="url(#SVGDCUexbkg)" class="haxqgvb8z wm-deco"/><path class="iirmkyo0r wm-deco"/></g>`,
		"fallback": "withicons-rangoli:snowboard",
	});
}

export default Component;
