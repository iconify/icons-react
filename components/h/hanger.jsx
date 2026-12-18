import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qbjn9bb7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qbjn9bb7t"/>`,
		"fallback": "nodo:hanger",
	});
}

export default Component;
