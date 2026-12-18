import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j3-v-abhy.css';
import '../../css/d/dxz22fbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j3-v-abhy"/><line x1="8.5" x2="14.5" y1="11.5" y2="2.75"/><line x1="12.75" x2="18.75" y1="11.5" y2="2.75"/><path class="dxz22fbtp"/></g>`,
		"fallback": "nodo:noodles",
	});
}

export default Component;
