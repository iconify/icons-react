import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mjgcz69gd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mjgcz69gd"/><line x1="16" x2="16" y1="3" y2="7"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:calendar-off",
	});
}

export default Component;
