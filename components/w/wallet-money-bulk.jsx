import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qb5xm4-1x.css';
import '../../css/d/dc5vknbtb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qb5xm4-1x"/><path class="dc5vknbtb"/></g>`,
		"fallback": "fmicon:wallet-money-bulk",
	});
}

export default Component;
