import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gt2bmyb1i.css';
import '../../css/r/rkr0f6brd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gt2bmyb1i"/><path class="rkr0f6brd"/></g>`,
		"fallback": "fmicon:filter-outline",
	});
}

export default Component;
