import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c6rx8xdul.css';
import '../../css/p/pidb93b8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c6rx8xdul secondary"/><path class="pidb93b8t primary"/></g>`,
		"fallback": "iconaut:crop-outside-duotone",
	});
}

export default Component;
