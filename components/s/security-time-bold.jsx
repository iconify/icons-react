import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yawyd4bxx.css';
import '../../css/f/fnq3ybcbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yawyd4bxx"/><path class="fnq3ybcbk"/></g>`,
		"fallback": "fmicon:security-time-bold",
	});
}

export default Component;
