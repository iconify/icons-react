import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f41qddu8g.css';
import '../../css/u/uzv5bw_9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f41qddu8g"/><path class="uzv5bw_9n"/><line x1="8.5" x2="8.5" y1="19.25" y2="21"/><line x1="11" x2="11" y1="19.25" y2="21"/></g>`,
		"fallback": "nodo:scarf",
	});
}

export default Component;
