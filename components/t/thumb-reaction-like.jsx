import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kkq9xx7co.css';
import '../../css/f/fqfgo3bve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kkq9xx7co"/><path class="fqfgo3bve"/>`,
		"fallback": "pikaicons:thumb-reaction-like",
	});
}

export default Component;
