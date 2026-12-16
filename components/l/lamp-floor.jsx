import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/g7trs0bqv.css';
import '../../css/p/pgqql6bua.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/n/np49-gpai.css';
import '../../css/h/hght1abex.css';
import '../../css/t/tix1iw6sh.css';
import '../../css/r/r7kugdccs.css';
import '../../css/q/qch2u3cbu.css';
import '../../css/a/ap76aabbd.css';
import '../../css/l/l3syp43qk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGnOLOBb9F" x1="0" x2="0" y1="21" y2="3" gradientUnits="userSpaceOnUse"><stop offset="0" class="g7trs0bqv"/><stop offset=".5" class="g7trs0bqv"/><stop offset="1" class="pgqql6bua"/></linearGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient><radialGradient id="SVGwSNaCbdZ" cx="9.18" cy="6.18" r="21.98" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="hght1abex wm-shadow"/><path fill="url(#SVGnOLOBb9F)" class="tix1iw6sh wm-a"/><path fill="url(#SVGwSNaCbdZ)" class="r7kugdccs wm-k"/><path class="qch2u3cbu wm-shine"/><path fill="url(#SVGDCUexbkg)" class="ap76aabbd wm-deco"/><path class="l3syp43qk wm-deco"/></g>`,
		"fallback": "withicons-rangoli:lamp-floor",
	});
}

export default Component;
