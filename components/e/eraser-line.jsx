import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rg5ivve-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rg5ivve-u"/>`,
		"fallback": "pikaicons:eraser-line",
	});
}

export default Component;
