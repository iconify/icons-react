import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j7lg5tb0e.css';
import '../../css/n/n1rwj1yoo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j7lg5tb0e"/><path class="n1rwj1yoo"/></g>`,
		"fallback": "fmicon:login-2-bold",
	});
}

export default Component;
