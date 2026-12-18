import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/px-o9ioka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="px-o9ioka"/><line x1="12" x2="12" y1="9" y2="17.25"/></g>`,
		"fallback": "nodo:thermometer",
	});
}

export default Component;
