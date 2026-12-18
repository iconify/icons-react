import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aec4e79ua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aec4e79ua"/>`,
		"fallback": "nodo:volume-high",
	});
}

export default Component;
