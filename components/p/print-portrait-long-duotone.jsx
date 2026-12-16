import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h6hyfce8r.css';
import '../../css/w/wg1isu9ek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h6hyfce8r secondary"/><path class="primary wg1isu9ek"/></g>`,
		"fallback": "iconaut:print-portrait-long-duotone",
	});
}

export default Component;
