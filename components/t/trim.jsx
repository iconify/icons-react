import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m-m1xekit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m-m1xekit"/>`,
		"fallback": "nodo:trim",
	});
}

export default Component;
