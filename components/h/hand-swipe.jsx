import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6g1jgnze.css';
import '../../css/e/el0zd0qgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k6g1jgnze"/><line x1="11" x2="11" y1="14.5" y2="16.75"/><line x1="3.5" x2="16.5" y1="4.5" y2="4.5"/><path class="el0zd0qgv"/></g>`,
		"fallback": "nodo:hand-swipe",
	});
}

export default Component;
