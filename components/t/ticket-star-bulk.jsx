import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/do1b4036x.css';
import '../../css/l/l1e99xvwp.css';
import '../../css/d/dimtsbcis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="do1b4036x"/><path class="l1e99xvwp"/><path class="dimtsbcis"/></g>`,
		"fallback": "fmicon:ticket-star-bulk",
	});
}

export default Component;
