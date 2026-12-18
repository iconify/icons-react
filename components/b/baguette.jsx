import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r9xqtwsox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r9xqtwsox"/><line x1="8.99" x2="8.64" y1="17.13" y2="13.24"/><line x1="12.18" x2="11.82" y1="13.94" y2="10.06"/><line x1="15.36" x2="15.01" y1="10.76" y2="6.87"/></g>`,
		"fallback": "nodo:baguette",
	});
}

export default Component;
