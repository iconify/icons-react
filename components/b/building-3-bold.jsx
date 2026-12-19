import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/do9a7jbwc.css';
import '../../css/y/y8d95ib4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="do9a7jbwc"/><path class="y8d95ib4k"/></g>`,
		"fallback": "fmicon:building-3-bold",
	});
}

export default Component;
