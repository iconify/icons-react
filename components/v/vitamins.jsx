import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/op30z3bsr.css';
import '../../css/d/dcrjjzb0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="op30z3bsr"/><line x1="11.97" x2="7.03" y1="16.97" y2="12.03"/><path class="dcrjjzb0c"/></g>`,
		"fallback": "nodo:vitamins",
	});
}

export default Component;
