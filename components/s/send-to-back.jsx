import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/h/h27r6hvzx.css';
import '../../css/l/la9s7bbgc.css';
import '../../css/i/idxmkqfxc.css';
import '../../css/i/isktcsb9r.css';
import '../../css/g/g1evlgjwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGvyQ5ZdHo" x1="8.99" x2="14.99" y1="2" y2="21.99" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGvyQ5ZdHo)" class="h27r6hvzx"/><path class="la9s7bbgc wm-a"/><path class="idxmkqfxc wm-shine"/><path class="isktcsb9r wm-shine"/><path class="g1evlgjwc wm-shine"/></g>`,
		"fallback": "withicons-utsav:send-to-back",
	});
}

export default Component;
