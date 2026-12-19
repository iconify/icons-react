import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ekwgvikup.css';
import '../../css/n/nmvx1f2pq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ekwgvikup"/><path class="nmvx1f2pq"/></g>`,
		"fallback": "fmicon:building-4-bold",
	});
}

export default Component;
