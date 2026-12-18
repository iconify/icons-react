import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/h/hu8x4sbru.css';
import '../../css/m/m2bsvepas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="9.5" x2="9.5" y1="16.5" y2="7.5"/><path class="hu8x4sbru"/><line x1="14.5" x2="14.5" y1="7.5" y2="16.5"/><path class="m2bsvepas"/></g>`,
		"fallback": "nodo:swap-vertical-circle",
	});
}

export default Component;
