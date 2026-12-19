import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wnq0-hbkm.css';
import '../../css/b/ba8o_xb_i.css';
import '../../css/q/qbi4tsbhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wnq0-hbkm"/><path class="ba8o_xb_i"/><path class="qbi4tsbhr"/></g>`,
		"fallback": "fmicon:wallet-3-bold",
	});
}

export default Component;
