import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/db3lmtb6o.css';
import '../../css/q/q2dx_nbol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="db3lmtb6o secondary"/><path class="primary q2dx_nbol"/></g>`,
		"fallback": "iconaut:clock-fast-duotone",
	});
}

export default Component;
