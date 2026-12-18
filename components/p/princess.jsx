import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/orh5d1bci.css';
import '../../css/h/h370cubqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="orh5d1bci"/><path class="h370cubqe"/></g>`,
		"fallback": "nodo:princess",
	});
}

export default Component;
