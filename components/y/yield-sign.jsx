import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f_ogyacxz.css';
import '../../css/m/m1ksi08eq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f_ogyacxz"/><path class="m1ksi08eq"/></g>`,
		"fallback": "nodo:yield-sign",
	});
}

export default Component;
