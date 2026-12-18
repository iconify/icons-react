import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjeii0bun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hjeii0bun"/><line x1="8.5" x2="15.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:tablet-keyboard",
	});
}

export default Component;
