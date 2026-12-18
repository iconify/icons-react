import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ydwe7jzvo.css';
import '../../css/b/bmgttd0nj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ydwe7jzvo"/><path class="bmgttd0nj"/><line x1="6" x2="3.25" y1="18" y2="20.75"/></g>`,
		"fallback": "nodo:green-energy",
	});
}

export default Component;
