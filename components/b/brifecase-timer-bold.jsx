import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m3vh8ccqh.css';
import '../../css/g/g06ge2brw.css';
import '../../css/l/lqyn7-a6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m3vh8ccqh"/><path class="g06ge2brw"/><path class="lqyn7-a6b"/></g>`,
		"fallback": "fmicon:brifecase-timer-bold",
	});
}

export default Component;
