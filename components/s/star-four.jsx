import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fk8uaob-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fk8uaob-w"/>`,
		"fallback": "nodo:star-four",
	});
}

export default Component;
