import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/clbfbhbsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="clbfbhbsd"/><line x1="3.5" x2="20.5" y1="3.5" y2="20.5"/></g>`,
		"fallback": "nodo:bell-off",
	});
}

export default Component;
