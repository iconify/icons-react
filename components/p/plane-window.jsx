import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/exg2k4cvw.css';
import '../../css/l/lwl8uqaob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="exg2k4cvw"/><path class="lwl8uqaob"/><line x1="8" x2="16" y1="10.5" y2="10.5"/></g>`,
		"fallback": "nodo:plane-window",
	});
}

export default Component;
