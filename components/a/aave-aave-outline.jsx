import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l-haebphq.css';
import '../../css/r/rk0c7q0od.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l-haebphq"/><path class="rk0c7q0od"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:aave-aave-outline",
	});
}

export default Component;
