import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ofxxd9b4u.css';
import '../../css/f/fd6a22-8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ofxxd9b4u"/><path class="fd6a22-8n"/></g>`,
		"fallback": "fmicon:ticket-2-bold",
	});
}

export default Component;
