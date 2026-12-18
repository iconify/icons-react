import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d5zsv4dup.css';
import '../../css/d/dya16-u0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d5zsv4dup"/><path class="dya16-u0p"/></g>`,
		"fallback": "nodo:lightbulb-dollar",
	});
}

export default Component;
