import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xeww9wbrr.css';
import '../../css/w/wshq1rvtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xeww9wbrr"/><path class="wshq1rvtm"/></g>`,
		"fallback": "fmicon:house-2-bold",
	});
}

export default Component;
