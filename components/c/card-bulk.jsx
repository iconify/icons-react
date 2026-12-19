import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cxsbytbra.css';
import '../../css/m/mkrn8lbjm.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cxsbytbra"/><path class="mkrn8lbjm"/><path class="y8koknbkr"/><path class="is8r5ibtx"/></g>`,
		"fallback": "fmicon:card-bulk",
	});
}

export default Component;
