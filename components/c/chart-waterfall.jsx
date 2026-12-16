import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/c/ci1sipc1m.css';
import '../../css/e/ezq135t2k.css';
import '../../css/o/ofmqkpbkp.css';
import '../../css/f/f4ncqgbpe.css';
import '../../css/q/qadmsmbsp.css';
import '../../css/s/s8nqkjbzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGANpbJcsV" cx="8.36" cy="7.64" r="20.99" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="ci1sipc1m wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="ezq135t2k wm-a"/><path fill="url(#SVGANpbJcsV)" class="ofmqkpbkp wm-k"/><path class="f4ncqgbpe wm-shine"/><path class="qadmsmbsp wm-deco"/><path class="s8nqkjbzs wm-deco"/></g>`,
		"fallback": "withicons-rangoli:chart-waterfall",
	});
}

export default Component;
