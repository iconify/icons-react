import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wj6e-unvw.css';
import '../../css/p/p_176yu8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wj6e-unvw"/><path class="p_176yu8d"/><line x1="12" x2="12" y1="3" y2="13"/><line x1="6" x2="18" y1="8" y2="8"/></g>`,
		"fallback": "nodo:chocolate-bar",
	});
}

export default Component;
