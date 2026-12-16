import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d88j38b7x.css';
import '../../css/p/p8vljgc6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d88j38b7x secondary"/><path class="p8vljgc6q primary"/></g>`,
		"fallback": "iconaut:terminal-record-duotone",
	});
}

export default Component;
