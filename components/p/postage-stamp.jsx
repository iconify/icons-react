import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3q1jgb7r.css';
import '../../css/b/bb2-uqo7b.css';
import '../../css/r/r0vug6brp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d3q1jgb7r"/><rect class="bb2-uqo7b"/><path class="r0vug6brp"/></g>`,
		"fallback": "nodo:postage-stamp",
	});
}

export default Component;
