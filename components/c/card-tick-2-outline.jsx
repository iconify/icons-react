import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vbh6a6byw.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/t/t29r_1bfd.css';
import '../../css/e/e-oxy6kmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vbh6a6byw"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="t29r_1bfd"/><path class="e-oxy6kmq"/></g>`,
		"fallback": "fmicon:card-tick-2-outline",
	});
}

export default Component;
