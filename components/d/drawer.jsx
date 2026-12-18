import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j13rtob-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j13rtob-n"/><line x1="10" x2="14" y1="17.25" y2="17.25"/><line x1="10" x2="14" y1="6.5" y2="6.5"/></g>`,
		"fallback": "nodo:drawer",
	});
}

export default Component;
