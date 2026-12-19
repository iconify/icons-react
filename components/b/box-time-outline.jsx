import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g666kw52r.css';
import '../../css/m/mpq9yab4s.css';
import '../../css/r/r8yt86b1e.css';
import '../../css/i/ikuz7jqsm.css';
import '../../css/k/k1pkdwbce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g666kw52r"/><path class="mpq9yab4s"/><path class="r8yt86b1e"/><path class="ikuz7jqsm"/><path class="k1pkdwbce"/></g>`,
		"fallback": "fmicon:box-time-outline",
	});
}

export default Component;
