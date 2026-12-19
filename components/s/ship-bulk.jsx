import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hz5q5hjkc.css';
import '../../css/h/hyey7hbcb.css';
import '../../css/o/ou8_i9boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hz5q5hjkc"/><path class="hyey7hbcb"/><path class="ou8_i9boj"/></g>`,
		"fallback": "fmicon:ship-bulk",
	});
}

export default Component;
