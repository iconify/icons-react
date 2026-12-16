import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/q/qvj3i5ynn.css';
import '../../css/c/c5p9yjb6m.css';
import '../../css/i/ixiwc03uo.css';
import '../../css/x/x96bxy4bj.css';
import '../../css/o/omgi49qtv.css';
import '../../css/a/aum-4_b8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGIsriGb4w" cx="7.22" cy="6.85" r="23.94" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="qvj3i5ynn wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="c5p9yjb6m wm-a"/><path fill="url(#SVGIsriGb4w)" class="ixiwc03uo wm-k"/><path class="wm-deco x96bxy4bj"/><path fill="url(#SVGDCUexbkg)" class="omgi49qtv wm-deco"/><path class="aum-4_b8i wm-deco"/></g>`,
		"fallback": "withicons-rangoli:fishing-rod",
	});
}

export default Component;
