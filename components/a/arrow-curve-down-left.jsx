import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/se6ekdbsu.css';
import '../../css/i/iz6z5zqsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="se6ekdbsu"/><path class="iz6z5zqsu"/></g>`,
		"fallback": "nodo:arrow-curve-down-left",
	});
}

export default Component;
