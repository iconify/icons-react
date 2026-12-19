import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xplz4rdsn.css';
import '../../css/o/o7c8j1bzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xplz4rdsn"/><path class="o7c8j1bzb"/></g>`,
		"fallback": "fmicon:lock-2-bold",
	});
}

export default Component;
