import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dc5t3mbaz.css';
import '../../css/f/fst75ib6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dc5t3mbaz"/><path class="fst75ib6y"/></g>`,
		"fallback": "fmicon:bag-tick-2-bold",
	});
}

export default Component;
