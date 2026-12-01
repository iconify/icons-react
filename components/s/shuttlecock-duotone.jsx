import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rhcn0ub9t.css';
import '../../css/e/eeky-xbwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rhcn0ub9t secondary"/><path class="eeky-xbwi primary"/></g>`,
		"fallback": "iconaut:shuttlecock-duotone",
	});
}

export default Component;
