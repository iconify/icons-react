import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dbqw21_7n.css';
import '../../css/x/xnb6t7bnr.css';
import '../../css/b/bfzrzi-be.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dbqw21_7n"/><path class="xnb6t7bnr"/><path class="bfzrzi-be"/></g>`,
		"fallback": "fmicon:award-bulk",
	});
}

export default Component;
