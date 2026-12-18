import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/woorf284x.css';
import '../../css/c/c0w5lxb4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="woorf284x"/><path class="c0w5lxb4x"/><line x1="9.25" x2="14.75" y1="12.25" y2="12.25"/></g>`,
		"fallback": "nodo:hacker",
	});
}

export default Component;
