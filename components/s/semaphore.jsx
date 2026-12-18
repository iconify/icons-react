import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qrsou4eip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qrsou4eip"/>`,
		"fallback": "nodo:semaphore",
	});
}

export default Component;
