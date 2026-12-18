import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sh259bcze.css';
import '../../css/o/oq071lbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sh259bcze"/><line x1="15.5" x2="21" y1="12" y2="12"/><path class="oq071lbya"/></g>`,
		"fallback": "nodo:api-request",
	});
}

export default Component;
