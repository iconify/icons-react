import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rukdrgscr.css';
import '../../css/w/wuhgv8bir.css';
import '../../css/r/r7nza1b3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rukdrgscr"/><path class="wuhgv8bir"/><path class="r7nza1b3q"/></g>`,
		"fallback": "fmicon:health-bulk",
	});
}

export default Component;
