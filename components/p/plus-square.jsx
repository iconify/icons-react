import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/es0hz10ey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="es0hz10ey"/>`,
		"fallback": "pikaicons:plus-square",
	});
}

export default Component;
