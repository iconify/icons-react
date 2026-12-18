import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-8r_k86j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y-8r_k86j"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:airplane-mode-off",
	});
}

export default Component;
