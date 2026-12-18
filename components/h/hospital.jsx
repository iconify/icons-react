import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvn-e4ove.css';
import '../../css/y/y3ja3hbuv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qvn-e4ove"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><path class="y3ja3hbuv"/></g>`,
		"fallback": "nodo:hospital",
	});
}

export default Component;
