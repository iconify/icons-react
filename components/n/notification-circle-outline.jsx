import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/irw5ehsqm.css';
import '../../css/g/gyora0bde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="irw5ehsqm"/><path class="gyora0bde"/></g>`,
		"fallback": "fmicon:notification-circle-outline",
	});
}

export default Component;
