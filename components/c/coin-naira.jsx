import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/t/tuhmzik1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="tuhmzik1n"/><line x1="6.5" x2="17.5" y1="9.75" y2="9.75"/><line x1="6.5" x2="17.5" y1="14.25" y2="14.25"/></g>`,
		"fallback": "nodo:coin-naira",
	});
}

export default Component;
