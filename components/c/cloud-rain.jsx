import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_0eihbwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_0eihbwc"/><line x1="8" x2="7" y1="18" y2="21"/><line x1="12" x2="11" y1="18" y2="21"/><line x1="16" x2="15" y1="18" y2="21"/></g>`,
		"fallback": "nodo:cloud-rain",
	});
}

export default Component;
