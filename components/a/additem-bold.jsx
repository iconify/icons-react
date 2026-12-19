import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tjwfc4pxc.css';
import '../../css/i/i0ydlk5qr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tjwfc4pxc"/><path class="i0ydlk5qr"/></g>`,
		"fallback": "fmicon:additem-bold",
	});
}

export default Component;
