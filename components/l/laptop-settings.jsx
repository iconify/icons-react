import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uabqj4-4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uabqj4-4z"/>`,
		"fallback": "nodo:laptop-settings",
	});
}

export default Component;
