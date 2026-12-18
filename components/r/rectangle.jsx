import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/su8imacnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="su8imacnz"/>`,
		"fallback": "nodo:rectangle",
	});
}

export default Component;
