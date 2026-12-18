import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_u7-5b9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y_u7-5b9c"/><line x1="3" x2="7" y1="9.5" y2="9.5"/><line x1="3" x2="7" y1="14.5" y2="14.5"/><line x1="17.5" x2="21" y1="12" y2="12"/></g>`,
		"fallback": "nodo:logic-gate",
	});
}

export default Component;
