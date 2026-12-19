import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u1j1robpz.css';
import '../../css/n/ne0e-6-7n.css';
import '../../css/g/g9i5iwbqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u1j1robpz"/><path class="ne0e-6-7n"/><path class="g9i5iwbqh"/></g>`,
		"fallback": "fmicon:receipt-add-bulk",
	});
}

export default Component;
