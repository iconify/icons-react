import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vmauvmbik.css';
import '../../css/t/tb3o_u2ty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vmauvmbik"/><rect class="tb3o_u2ty"/></g>`,
		"fallback": "nodo:test-tube-rack",
	});
}

export default Component;
