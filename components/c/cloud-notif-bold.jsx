import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pq0a9ibqn.css';
import '../../css/o/ox5fjacle.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pq0a9ibqn"/><path class="ox5fjacle"/></g>`,
		"fallback": "fmicon:cloud-notif-bold",
	});
}

export default Component;
