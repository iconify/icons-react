import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c8t0bi4ii.css';
import '../../css/q/q9ola53bp.css';
import '../../css/o/oma9a6bsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c8t0bi4ii"/><path class="q9ola53bp"/><path class="oma9a6bsc"/></g>`,
		"fallback": "fmicon:security-safe-outline",
	});
}

export default Component;
