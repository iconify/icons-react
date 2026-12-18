import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fi6kecb6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fi6kecb6y"/><line x1="8" x2="21" y1="4" y2="4"/><line x1="8" x2="8" y1="2.75" y2="5.25"/><line x1="21" x2="21" y1="2.75" y2="5.25"/><line x1="4" x2="4" y1="8" y2="21"/><line x1="2.75" x2="5.25" y1="8" y2="8"/><line x1="2.75" x2="5.25" y1="21" y2="21"/></g>`,
		"fallback": "nodo:dimensions",
	});
}

export default Component;
