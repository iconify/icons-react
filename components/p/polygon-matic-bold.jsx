import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wqffwachj.css';
import '../../css/f/fbct3zp6b.css';
import '../../css/a/ape-wabsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wqffwachj"/><path class="fbct3zp6b"/><path class="ape-wabsd"/></g>`,
		"fallback": "fmicon:polygon-matic-bold",
	});
}

export default Component;
