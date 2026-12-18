import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x4bjawijs.css';
import '../../css/r/ry4gdhbod.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x4bjawijs"/><path class="ry4gdhbod"/></g>`,
		"fallback": "nodo:arrow-zigzag",
	});
}

export default Component;
