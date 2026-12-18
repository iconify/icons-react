import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nk-0bubxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nk-0bubxt"/><line x1="6.75" x2="6.25" y1="8.5" y2="4"/><line x1="17.25" x2="17.75" y1="8.5" y2="4"/></g>`,
		"fallback": "nodo:bra",
	});
}

export default Component;
