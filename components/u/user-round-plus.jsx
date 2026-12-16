import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/n/n1jrtebin.css';
import '../../css/h/h3nfpcbjc.css';
import '../../css/c/cjc9u_ber.css';
import '../../css/i/idaeq8bnf.css';
import '../../css/g/glj4lccuj.css';
import '../../css/o/ov0yjo-yw.css';
import '../../css/f/fqb95vbwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGiUtrWtmr" cx="5.24" cy="7" r="21.75" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="n1jrtebin wm-shadow"/><path fill="url(#SVGiUtrWtmr)" class="h3nfpcbjc wm-k"/><path class="cjc9u_ber wm-shine"/><path class="idaeq8bnf wm-s"/><path class="glj4lccuj wm-deco"/><path fill="url(#SVGDCUexbkg)" class="ov0yjo-yw wm-deco"/><path class="fqb95vbwr wm-deco"/></g>`,
		"fallback": "withicons-rangoli:user-round-plus",
	});
}

export default Component;
