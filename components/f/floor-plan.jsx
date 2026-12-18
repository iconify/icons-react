import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';
import '../../css/y/y7_lqimob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dau6xu-gm"/><line x1="12.5" x2="12.5" y1="3" y2="8.5"/><line x1="3" x2="8.5" y1="13" y2="13"/><path class="y7_lqimob"/></g>`,
		"fallback": "nodo:floor-plan",
	});
}

export default Component;
