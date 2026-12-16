import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/s/sh9yg-jtc.css';
import '../../css/k/kck4lnb0y.css';
import '../../css/p/pjl75lbgf.css';
import '../../css/y/yust4pb9z.css';
import '../../css/r/rr4hqvg8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGHB17eeWg" cx="7.56" cy="6.34" r="25.71" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path fill="url(#SVGDCUexbkg)" class="sh9yg-jtc wm-a"/><path fill="url(#SVGHB17eeWg)" class="kck4lnb0y wm-k"/><path class="pjl75lbgf wm-deco"/><path fill="url(#SVGDCUexbkg)" class="wm-deco yust4pb9z"/><path class="rr4hqvg8g wm-deco"/></g>`,
		"fallback": "withicons-rangoli:scan-line",
	});
}

export default Component;
