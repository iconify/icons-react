import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/ki1t7xe3p.css';
import '../../css/x/xms7q3bqx.css';
import '../../css/e/ewo-9nb9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ki1t7xe3p"/><path class="xms7q3bqx"/><path class="ewo-9nb9l"/></g>`,
		"fallback": "fmicon:scissor-bold",
	});
}

export default Component;
