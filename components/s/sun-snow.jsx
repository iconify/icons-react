import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/x/xmy92lbyw.css';
import '../../css/b/b10ry-kmx.css';
import '../../css/x/xj1h7xbil.css';
import '../../css/t/tes-03g2t.css';
import '../../css/g/g-4j0dbde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGVcqN4b1o" cx="6.8" cy="6.8" r="4.6" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="wm-shadow xmy92lbyw"/><path stroke="url(#SVGVcqN4b1o)" class="b10ry-kmx wm-k"/><path fill="url(#SVGVcqN4b1o)" class="wm-k xj1h7xbil"/><path class="tes-03g2t wm-shine"/><path stroke="url(#SVGDCUexbkg)" class="g-4j0dbde wm-a"/></g>`,
		"fallback": "withicons-rangoli:sun-snow",
	});
}

export default Component;
