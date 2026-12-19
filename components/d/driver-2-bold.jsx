import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t5nhbocod.css';
import '../../css/n/nc-q6_b4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t5nhbocod"/><path class="nc-q6_b4y"/></g>`,
		"fallback": "fmicon:driver-2-bold",
	});
}

export default Component;
