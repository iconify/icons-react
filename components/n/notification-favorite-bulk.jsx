import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bxnrejcyt.css';
import '../../css/b/b_ei6zb_z.css';
import '../../css/t/tc709dzqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bxnrejcyt"/><path class="b_ei6zb_z"/><path class="tc709dzqr"/></g>`,
		"fallback": "fmicon:notification-favorite-bulk",
	});
}

export default Component;
