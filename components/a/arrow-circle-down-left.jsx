import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/y/y8y6rlb1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="15.5" x2="8.5" y1="8.5" y2="15.5"/><path class="y8y6rlb1p"/></g>`,
		"fallback": "nodo:arrow-circle-down-left",
	});
}

export default Component;
