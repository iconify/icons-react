import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d9b6t1bjf.css';
import '../../css/r/ry4gdhbod.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d9b6t1bjf"/><path class="ry4gdhbod"/></g>`,
		"fallback": "nodo:trending-flat",
	});
}

export default Component;
