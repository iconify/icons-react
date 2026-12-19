import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pit-peb6o.css';
import '../../css/w/w2c8c-rzl.css';
import '../../css/d/du5o5qbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pit-peb6o"/><path class="w2c8c-rzl"/><path class="du5o5qbpo"/></g>`,
		"fallback": "fmicon:calendar-remove-bold",
	});
}

export default Component;
