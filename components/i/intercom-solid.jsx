import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wy18pdlmr.css';
import '../../css/w/wdr2xhbwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wy18pdlmr"/><path class="wdr2xhbwk"/></g>`,
		"fallback": "iconaut:intercom-solid",
	});
}

export default Component;
