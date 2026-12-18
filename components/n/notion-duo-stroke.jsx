import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nvsn3nb4y.css';
import '../../css/h/hxt03ebmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nvsn3nb4y"/><path class="hxt03ebmo"/>`,
		"fallback": "pikaicons:notion-duo-stroke",
	});
}

export default Component;
