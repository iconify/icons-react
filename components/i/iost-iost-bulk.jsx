import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yrja6_bmi.css';
import '../../css/t/tg3r4msdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yrja6_bmi"/><path class="tg3r4msdq"/></g>`,
		"fallback": "fmicon:iost-iost-bulk",
	});
}

export default Component;
