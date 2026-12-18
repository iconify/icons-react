import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ed165l5mo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ed165l5mo"/>`,
		"fallback": "nodo:heart",
	});
}

export default Component;
