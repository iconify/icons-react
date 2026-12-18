import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ee_3ahb8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ee_3ahb8d"/>`,
		"fallback": "nodo:bluetooth-plus",
	});
}

export default Component;
