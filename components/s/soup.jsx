import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ul817u2au.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ul817u2au"/>`,
		"fallback": "nodo:soup",
	});
}

export default Component;
