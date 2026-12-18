import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y96skpwcc.css';
import '../../css/y/yp8y6fbuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y96skpwcc"/><line x1="3.5" x2="20.5" y1="20.75" y2="20.75"/><path class="yp8y6fbuf"/><line x1="8" x2="13" y1="12.25" y2="14.25"/></g>`,
		"fallback": "nodo:exercise-bike",
	});
}

export default Component;
