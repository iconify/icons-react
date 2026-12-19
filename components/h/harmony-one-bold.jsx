import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f6d7hvbpv.css';
import '../../css/x/xb2zbr2we.css';
import '../../css/u/uzn5r62ue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f6d7hvbpv"/><path class="xb2zbr2we"/><path class="uzn5r62ue"/></g>`,
		"fallback": "fmicon:harmony-one-bold",
	});
}

export default Component;
