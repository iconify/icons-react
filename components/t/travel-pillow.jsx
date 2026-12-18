import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/miws7v8zr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="miws7v8zr"/>`,
		"fallback": "nodo:travel-pillow",
	});
}

export default Component;
