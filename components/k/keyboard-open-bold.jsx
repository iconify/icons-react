import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tjgw4qb5o.css';
import '../../css/j/jlz3awbnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tjgw4qb5o"/><path class="jlz3awbnk"/></g>`,
		"fallback": "fmicon:keyboard-open-bold",
	});
}

export default Component;
