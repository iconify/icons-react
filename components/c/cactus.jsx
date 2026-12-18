import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yb1b3hllq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yb1b3hllq"/>`,
		"fallback": "nodo:cactus",
	});
}

export default Component;
