import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wb5q6nm7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wb5q6nm7e"/>`,
		"fallback": "nodo:ai-detector",
	});
}

export default Component;
