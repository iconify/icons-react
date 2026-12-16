import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/n/nio4wiblp.css';
import '../../css/f/frqztabud.css';
import '../../css/n/n5lo6ubqu.css';
import '../../css/s/sr9238ahw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGEqNHfdlh" cx="4.56" cy="6.46" r="19.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="nio4wiblp wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="frqztabud wm-a"/><path fill="url(#SVGEqNHfdlh)" class="n5lo6ubqu wm-k"/><path class="sr9238ahw wm-shine"/></g>`,
		"fallback": "withicons-rangoli:layout-panel-left",
	});
}

export default Component;
