import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y8a5g0bvm.css';
import '../../css/g/g_0as5q0x.css';
import '../../css/n/n0s8eobie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y8a5g0bvm"/><line x1="6" x2="15.5" y1="12" y2="12"/><rect class="g_0as5q0x"/><path class="n0s8eobie"/><line x1="15.5" x2="19.5" y1="10.5" y2="21"/></g>`,
		"fallback": "nodo:golf-bag",
	});
}

export default Component;
