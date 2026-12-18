import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wlqesbc8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wlqesbc8o"/>`,
		"fallback": "nodo:bell-x",
	});
}

export default Component;
