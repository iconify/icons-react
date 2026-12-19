import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e1fgo1b4y.css';
import '../../css/w/we0v54amc.css';
import '../../css/d/djhxreb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e1fgo1b4y"/><path class="we0v54amc"/><path class="djhxreb6k"/></g>`,
		"fallback": "fmicon:eos-eos-bold",
	});
}

export default Component;
