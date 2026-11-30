import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fmsv1cbvl.css';
import '../../css/r/r3768ybja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fmsv1cbvl secondary"/><path class="primary r3768ybja"/></g>`,
		"fallback": "iconaut:line-start-diamond-duotone",
	});
}

export default Component;
