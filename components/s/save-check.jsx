import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wxheyrbzq.css';
import '../../css/i/ipf-3fb9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wxheyrbzq"/><path class="ipf-3fb9e"/></g>`,
		"fallback": "nodo:save-check",
	});
}

export default Component;
