import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vl8d0cbzj.css';
import '../../css/f/f711r7bcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vl8d0cbzj"/><path class="f711r7bcv"/></g>`,
		"fallback": "fmicon:receipt-3-outline",
	});
}

export default Component;
