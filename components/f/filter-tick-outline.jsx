import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c2ik2_bud.css';
import '../../css/k/knuv259mj.css';
import '../../css/h/hi7-5rb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c2ik2_bud"/><path class="knuv259mj"/><path class="hi7-5rb4b"/></g>`,
		"fallback": "fmicon:filter-tick-outline",
	});
}

export default Component;
