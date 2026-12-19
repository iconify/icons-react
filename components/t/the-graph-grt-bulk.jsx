import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/z/zaehn8bbv.css';
import '../../css/l/l1n50ub2w.css';
import '../../css/v/v3u_g3bms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="zaehn8bbv"/><path class="l1n50ub2w"/><path class="v3u_g3bms"/></g>`,
		"fallback": "fmicon:the-graph-grt-bulk",
	});
}

export default Component;
