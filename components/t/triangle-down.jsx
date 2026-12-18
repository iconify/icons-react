import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pynf0m-il.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pynf0m-il"/>`,
		"fallback": "nodo:triangle-down",
	});
}

export default Component;
