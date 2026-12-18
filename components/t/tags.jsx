import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_2tvxhnv.css';
import '../../css/y/y2lb_wb9b.css';
import '../../css/m/m1s1cqbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y_2tvxhnv"/><circle class="y2lb_wb9b"/><path class="m1s1cqbpz"/></g>`,
		"fallback": "nodo:tags",
	});
}

export default Component;
