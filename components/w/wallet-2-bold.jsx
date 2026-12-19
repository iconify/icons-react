import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v7wxnvbzt.css';
import '../../css/r/r-vx40biv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v7wxnvbzt"/><path class="r-vx40biv"/></g>`,
		"fallback": "fmicon:wallet-2-bold",
	});
}

export default Component;
