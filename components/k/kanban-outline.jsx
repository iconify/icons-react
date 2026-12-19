import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y3r06gtin.css';
import '../../css/c/c5qzwfwoe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y3r06gtin"/><path class="c5qzwfwoe"/></g>`,
		"fallback": "fmicon:kanban-outline",
	});
}

export default Component;
