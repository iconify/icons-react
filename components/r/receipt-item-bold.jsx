import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dhzh4sb0s.css';
import '../../css/f/fsbekv6pi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dhzh4sb0s"/><path class="fsbekv6pi"/></g>`,
		"fallback": "fmicon:receipt-item-bold",
	});
}

export default Component;
