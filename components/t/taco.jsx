import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rk2q4lbsv.css';
import '../../css/k/k_b_16bfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rk2q4lbsv"/><path class="k_b_16bfa"/></g>`,
		"fallback": "nodo:taco",
	});
}

export default Component;
