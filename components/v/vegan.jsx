import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3mdpgq6j.css';
import '../../css/o/onkqwxb8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x3mdpgq6j"/><path class="onkqwxb8l"/></g>`,
		"fallback": "nodo:vegan",
	});
}

export default Component;
