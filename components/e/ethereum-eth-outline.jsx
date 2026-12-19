import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k4yffbbsf.css';
import '../../css/o/oniz-oboe.css';
import '../../css/c/cw-xysboe.css';
import '../../css/u/uxdjqabkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k4yffbbsf"/><path class="oniz-oboe"/><path class="cw-xysboe"/><path class="uxdjqabkz"/></g>`,
		"fallback": "fmicon:ethereum-eth-outline",
	});
}

export default Component;
