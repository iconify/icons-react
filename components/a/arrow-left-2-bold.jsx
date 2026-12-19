import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w_s0mfbjv.css';
import '../../css/m/m1wlphh3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w_s0mfbjv"/><path class="m1wlphh3g"/></g>`,
		"fallback": "fmicon:arrow-left-2-bold",
	});
}

export default Component;
