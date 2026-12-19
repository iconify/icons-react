import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap7l6wm7c.css';
import '../../css/y/yamg4jbks.css';
import '../../css/u/u4_561ami.css';
import '../../css/e/e1x27xb8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap7l6wm7c"/><path class="yamg4jbks"/><path class="u4_561ami"/><path class="e1x27xb8k"/></g>`,
		"fallback": "fmicon:money-change-bulk",
	});
}

export default Component;
