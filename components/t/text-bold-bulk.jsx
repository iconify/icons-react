import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xqi2kobzr.css';
import '../../css/w/w5ollsbrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xqi2kobzr"/><path class="w5ollsbrs"/></g>`,
		"fallback": "fmicon:text-bold-bulk",
	});
}

export default Component;
