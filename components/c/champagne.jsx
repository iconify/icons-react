import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dk2v6bcis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dk2v6bcis"/><line x1="13.95" x2="14.21" y1="4.82" y2="3.34"/><line x1="15.08" x2="16.72" y1="5.54" y2="4.39"/><line x1="15.37" x2="16.85" y1="6.84" y2="7.1"/></g>`,
		"fallback": "nodo:champagne",
	});
}

export default Component;
