import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jiw1qcc-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jiw1qcc-b"/>`,
		"fallback": "nodo:signature-plus",
	});
}

export default Component;
