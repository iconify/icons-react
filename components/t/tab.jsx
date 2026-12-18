import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sk-0enkoi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sk-0enkoi"/><line x1="8.5" x2="15.5" y1="11" y2="11"/></g>`,
		"fallback": "nodo:tab",
	});
}

export default Component;
