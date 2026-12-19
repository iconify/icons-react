import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n73l-rvnc.css';
import '../../css/c/cppzpl_yp.css';
import '../../css/m/m8v0rlbck.css';
import '../../css/y/ydp5nccpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n73l-rvnc"/><path class="cppzpl_yp"/><path class="m8v0rlbck"/><path class="ydp5nccpx"/></g>`,
		"fallback": "fmicon:check-outline",
	});
}

export default Component;
