import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k0ioi9mho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k0ioi9mho"/>`,
		"fallback": "nodo:starburst",
	});
}

export default Component;
