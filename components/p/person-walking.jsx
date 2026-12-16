import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/e/ej4yjodwn.css';
import '../../css/r/rerfs0bfn.css';
import '../../css/a/a5ik6th8n.css';
import '../../css/a/a3uk8n6yk.css';
import '../../css/u/ubiwtl92t.css';
import '../../css/w/wdog6qtfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGluEGcbwE" cx="8.62" cy="6.18" r="21.09" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="ej4yjodwn wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="rerfs0bfn wm-a"/><path fill="url(#SVGluEGcbwE)" class="a5ik6th8n wm-k"/><path class="a3uk8n6yk wm-deco"/><path fill="url(#SVGDCUexbkg)" class="ubiwtl92t wm-deco"/><path class="wdog6qtfu wm-deco"/></g>`,
		"fallback": "withicons-rangoli:person-walking",
	});
}

export default Component;
