import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oa2oy8bqz.css';
import '../../css/o/oxog314nm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oa2oy8bqz"/><path class="oxog314nm"/></g>`,
		"fallback": "fmicon:pause-outline",
	});
}

export default Component;
