import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/x/x0npdtb6h.css';
import '../../css/f/f55lw4bpz.css';
import '../../css/z/z5vmrmbyw.css';
import '../../css/q/qg-h9ybmr.css';
import '../../css/j/j1kevlbyl.css';
import '../../css/s/sm5-kzboc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGuaEPaeok" cx="9.62" cy="4.64" r="15.77" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="wm-shadow x0npdtb6h"/><path fill="url(#SVGDCUexbkg)" class="f55lw4bpz wm-a"/><path fill="url(#SVGuaEPaeok)" class="wm-k z5vmrmbyw"/><path class="qg-h9ybmr wm-shine"/><path class="j1kevlbyl wm-deco"/><path class="sm5-kzboc wm-deco"/></g>`,
		"fallback": "withicons-rangoli:mic-2",
	});
}

export default Component;
