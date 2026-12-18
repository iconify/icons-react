import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ev6a6t3yx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ev6a6t3yx"/><line x1="6" x2="18" y1="6.75" y2="6.75"/></g>`,
		"fallback": "nodo:pants",
	});
}

export default Component;
