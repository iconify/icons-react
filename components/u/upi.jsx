import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mckw8ybrd.css';
import '../../css/k/k1p4lrnul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mckw8ybrd"/><path class="k1p4lrnul"/></g>`,
		"fallback": "reicon:upi",
	});
}

export default Component;
