import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t56k-5btn.css';
import '../../css/w/wdfi-0evt.css';
import '../../css/c/ckqp1ybxi.css';
import '../../css/l/l67msqe7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t56k-5btn"/><path class="wdfi-0evt"/><path class="ckqp1ybxi"/><path class="l67msqe7d"/></g>`,
		"fallback": "fmicon:cpu-setting-bold",
	});
}

export default Component;
