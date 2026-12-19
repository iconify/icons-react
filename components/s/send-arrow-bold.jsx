import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xvo9jbb6o.css';
import '../../css/e/eslx2kk0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xvo9jbb6o"/><path class="eslx2kk0m"/></g>`,
		"fallback": "fmicon:send-arrow-bold",
	});
}

export default Component;
