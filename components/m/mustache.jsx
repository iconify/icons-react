import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yolck5b7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yolck5b7h"/>`,
		"fallback": "nodo:mustache",
	});
}

export default Component;
