import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/godk8tfct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="godk8tfct"/>`,
		"fallback": "nodo:shield-pause",
	});
}

export default Component;
