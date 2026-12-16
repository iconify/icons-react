import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/ph6pzl_9s.css';
import '../../css/s/sdrj-sxkr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ph6pzl_9s secondary"/><path class="primary sdrj-sxkr"/></g>`,
		"fallback": "iconaut:landscape-duotone",
	});
}

export default Component;
