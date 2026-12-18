import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/grr92qbhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="grr92qbhz"/>`,
		"fallback": "nodo:bluetooth",
	});
}

export default Component;
