import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z6k61kboe.css';
import '../../css/w/wmxk_54kp.css';
import '../../css/t/t_sqkzbav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z6k61kboe"/><path class="wmxk_54kp"/><path class="t_sqkzbav"/></g>`,
		"fallback": "fmicon:path-outline",
	});
}

export default Component;
