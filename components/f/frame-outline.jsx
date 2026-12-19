import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pa0nuzepn.css';
import '../../css/b/bb5zb-1-g.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pa0nuzepn"/><path class="bb5zb-1-g"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:frame-outline",
	});
}

export default Component;
