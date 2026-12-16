import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/m/m4b8ddbra.css';
import '../../css/q/qohb3jbzz.css';
import '../../css/g/gubh5r8ln.css';
import '../../css/g/gfpj50bak.css';
import '../../css/p/p7shhrbbj.css';
import '../../css/d/dhmfygb-w.css';
import '../../css/x/xkaeprbcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGvBByHcpT" cx="7.64" cy="4.48" r="20.3" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="m4b8ddbra wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="qohb3jbzz wm-a"/><path fill="url(#SVGvBByHcpT)" class="gubh5r8ln wm-k"/><path class="gfpj50bak wm-shine"/><path class="p7shhrbbj wm-s"/><path class="dhmfygb-w wm-deco"/><path class="wm-deco xkaeprbcb"/></g>`,
		"fallback": "withicons-rangoli:umbrella-off",
	});
}

export default Component;
