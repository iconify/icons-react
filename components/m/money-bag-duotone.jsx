import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fc1i1b7zt.css';
import '../../css/a/af6waxbhj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fc1i1b7zt"/><path class="af6waxbhj"/></g>`,
		"fallback": "pullo:money-bag-duotone",
	});
}

export default Component;
