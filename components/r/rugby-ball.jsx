import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lb72w3bev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lb72w3bev"/>`,
		"fallback": "nodo:rugby-ball",
	});
}

export default Component;
