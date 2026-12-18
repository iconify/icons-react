import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/p/pvtqq9b4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="8.25" x2="15.75" y1="7" y2="7"/><line x1="8.25" x2="15.75" y1="10.25" y2="10.25"/><path class="pvtqq9b4j"/></g>`,
		"fallback": "nodo:coin-rupee",
	});
}

export default Component;
