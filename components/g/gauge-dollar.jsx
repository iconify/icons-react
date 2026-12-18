import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgs9sobns.css';
import '../../css/e/e05j7tbnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgs9sobns"/><path class="e05j7tbnm"/></g>`,
		"fallback": "nodo:gauge-dollar",
	});
}

export default Component;
