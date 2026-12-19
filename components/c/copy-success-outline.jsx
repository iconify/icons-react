import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t97oh4bxt.css';
import '../../css/f/fpgmxss-z.css';
import '../../css/e/ein1nhbhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t97oh4bxt"/><path class="fpgmxss-z"/><path class="ein1nhbhj"/></g>`,
		"fallback": "fmicon:copy-success-outline",
	});
}

export default Component;
