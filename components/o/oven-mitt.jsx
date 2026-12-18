import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y2_d18bym.css';
import '../../css/m/m3_h-6mrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y2_d18bym"/><rect class="m3_h-6mrt"/></g>`,
		"fallback": "nodo:oven-mitt",
	});
}

export default Component;
