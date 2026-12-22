import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/j924j0bbk.css';
import '../../css/u/uvz1r6b1r.css';
import '../../css/y/yrndnabye.css';
import '../../css/m/mg17i7flo.css';
import '../../css/s/swyea-2od.css';
import '../../css/h/h94ys7ubj.css';
import '../../css/p/pxp3w_n1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="j924j0bbk"/><path class="uvz1r6b1r"/><path class="yrndnabye"/><path class="mg17i7flo"/><path class="swyea-2od"/><path class="h94ys7ubj"/><path class="pxp3w_n1u"/></g>`,
		"fallback": "matita:network",
	});
}

export default Component;
