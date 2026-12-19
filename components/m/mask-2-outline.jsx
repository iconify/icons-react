import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dmio0ub3d.css';
import '../../css/r/rra50cc3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dmio0ub3d"/><path class="rra50cc3z"/></g>`,
		"fallback": "fmicon:mask-2-outline",
	});
}

export default Component;
