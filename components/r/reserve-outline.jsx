import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uvaw6425q.css';
import '../../css/p/pc85jzbdu.css';
import '../../css/m/mks35p1hq.css';
import '../../css/y/ylp01-7yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uvaw6425q"/><path class="pc85jzbdu"/><path class="mks35p1hq"/><path class="ylp01-7yc"/></g>`,
		"fallback": "fmicon:reserve-outline",
	});
}

export default Component;
