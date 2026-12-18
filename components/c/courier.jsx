import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo9b43bsy.css';
import '../../css/x/xr85-pb8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fo9b43bsy"/><line x1="16.25" x2="19.75" y1="8" y2="8"/><rect class="xr85-pb8l"/><line x1="12" x2="12" y1="15.75" y2="17.75"/></g>`,
		"fallback": "nodo:courier",
	});
}

export default Component;
