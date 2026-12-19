import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vl8d0cbzj.css';
import '../../css/f/f711r7bcv.css';
import '../../css/j/j7pj69x0x.css';
import '../../css/z/zrsb8s31p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vl8d0cbzj"/><path class="f711r7bcv"/><path class="j7pj69x0x"/><path class="zrsb8s31p"/></g>`,
		"fallback": "fmicon:receipt-text-outline",
	});
}

export default Component;
