import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tc62lccpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tc62lccpy"/>`,
		"fallback": "nodo:crowbar",
	});
}

export default Component;
