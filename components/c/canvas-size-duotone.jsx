import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p74yfyb8u.css';
import '../../css/i/iflofk65q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p74yfyb8u secondary"/><path class="iflofk65q primary"/></g>`,
		"fallback": "iconaut:canvas-size-duotone",
	});
}

export default Component;
