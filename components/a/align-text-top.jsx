import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1y79885h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="4" y2="4"/><line x1="12" x2="12" y1="20" y2="8"/><path class="f1y79885h"/></g>`,
		"fallback": "nodo:align-text-top",
	});
}

export default Component;
