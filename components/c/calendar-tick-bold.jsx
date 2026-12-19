import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pit-peb6o.css';
import '../../css/c/c339gnbrr.css';
import '../../css/m/mfn9x0kxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pit-peb6o"/><path class="c339gnbrr"/><path class="mfn9x0kxy"/></g>`,
		"fallback": "fmicon:calendar-tick-bold",
	});
}

export default Component;
