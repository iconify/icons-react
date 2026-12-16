import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/s/s0sx34bty.css';
import '../../css/r/r71c7ybyi.css';
import '../../css/r/rp608kbci.css';
import '../../css/p/pty0ul5ib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGE7Ml6cOe" cx="9.38" cy="6.81" r="19.03" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="s0sx34bty wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="r71c7ybyi wm-a"/><path fill="url(#SVGE7Ml6cOe)" class="rp608kbci wm-k"/><path class="pty0ul5ib wm-deco"/></g>`,
		"fallback": "withicons-rangoli:chart-bubble",
	});
}

export default Component;
