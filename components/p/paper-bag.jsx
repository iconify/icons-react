import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/osj2tib4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="osj2tib4y"/><line x1="8" x2="8" y1="4" y2="21"/></g>`,
		"fallback": "nodo:paper-bag",
	});
}

export default Component;
