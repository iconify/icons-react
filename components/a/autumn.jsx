import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ghk4xcbte.css';
import '../../css/h/hfzlmm7bd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ghk4xcbte"/><line x1="6.5" x2="13.75" y1="15.5" y2="8.25"/><line x1="6.5" x2="4" y1="15.5" y2="18"/><path class="hfzlmm7bd"/></g>`,
		"fallback": "nodo:autumn",
	});
}

export default Component;
