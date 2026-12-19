import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x9s2bo-fn.css';
import '../../css/y/ynz31ibwm.css';
import '../../css/v/v3u_g3bms.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x9s2bo-fn"/><path class="ynz31ibwm"/><path class="v3u_g3bms"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:the-graph-grt-outline",
	});
}

export default Component;
