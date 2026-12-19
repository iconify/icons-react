import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lyhe2jbfr.css';
import '../../css/m/mh8g7abxm.css';
import '../../css/p/ppvziabfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lyhe2jbfr"/><path class="mh8g7abxm"/><path class="ppvziabfy"/></g>`,
		"fallback": "fmicon:grid-7-bulk",
	});
}

export default Component;
