import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y59ksttar.css';
import '../../css/q/qh4uvgxuy.css';
import '../../css/e/e4huvq9ck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y59ksttar"/><path class="qh4uvgxuy"/><path class="e4huvq9ck"/></g>`,
		"fallback": "fmicon:slash-bulk",
	});
}

export default Component;
