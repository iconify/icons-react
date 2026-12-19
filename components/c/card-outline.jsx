import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lsbyrbcyh.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/n/ncis9bbkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lsbyrbcyh"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="ncis9bbkk"/></g>`,
		"fallback": "fmicon:card-outline",
	});
}

export default Component;
