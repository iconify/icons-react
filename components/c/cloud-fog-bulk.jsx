import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zmc71og7o.css';
import '../../css/i/im2vqcb6g.css';
import '../../css/q/qyuhzbcuf.css';
import '../../css/u/u0fpp1_xh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zmc71og7o"/><path class="im2vqcb6g"/><path class="qyuhzbcuf"/><path class="u0fpp1_xh"/></g>`,
		"fallback": "fmicon:cloud-fog-bulk",
	});
}

export default Component;
