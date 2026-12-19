import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wssqosb4z.css';
import '../../css/q/qshdigbtx.css';
import '../../css/e/ehzgye4oj.css';
import '../../css/c/cxp57xeje.css';
import '../../css/k/k0ssjbfzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wssqosb4z"/><path class="qshdigbtx"/><path class="ehzgye4oj"/><path class="cxp57xeje"/><path class="k0ssjbfzc"/></g>`,
		"fallback": "fmicon:calendar-3-bold",
	});
}

export default Component;
