import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/h/h6cvale1v.css';
import '../../css/i/ipohksb7h.css';
import '../../css/n/n94m-r5qr.css';
import '../../css/b/b9t55fb6q.css';
import '../../css/i/igf1v5y9y.css';
import '../../css/h/hs-z5rbaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGWOiPHcCo" cx="5.38" cy="6.46" r="22.52" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="h6cvale1v wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="ipohksb7h wm-a"/><path fill="url(#SVGWOiPHcCo)" class="n94m-r5qr wm-k"/><path fill="url(#SVGDCUexbkg)" class="b9t55fb6q wm-a"/><path class="igf1v5y9y wm-shine"/><path class="hs-z5rbaw wm-s"/></g>`,
		"fallback": "withicons-rangoli:door-lock",
	});
}

export default Component;
