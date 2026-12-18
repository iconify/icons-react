import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xue3w5bev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xue3w5bev"/><line x1="6.25" x2="17.75" y1="20" y2="20"/></g>`,
		"fallback": "nodo:greater-than-equal",
	});
}

export default Component;
