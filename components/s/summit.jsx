import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_6mshb_j.css';
import '../../css/j/jeopx0gxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u_6mshb_j"/><line x1="10.5" x2="10.5" y1="9.5" y2="3"/><path class="jeopx0gxr"/></g>`,
		"fallback": "nodo:summit",
	});
}

export default Component;
