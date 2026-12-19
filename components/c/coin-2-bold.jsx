import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nd_59co_s.css';
import '../../css/n/nu4kubbbp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nd_59co_s"/><path class="nu4kubbbp"/></g>`,
		"fallback": "fmicon:coin-2-bold",
	});
}

export default Component;
