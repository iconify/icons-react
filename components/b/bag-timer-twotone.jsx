import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uk8jc7bcf.css';
import '../../css/q/qzg60ibhl.css';
import '../../css/u/u0w44ud_q.css';
import '../../css/y/yr5v_tbfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uk8jc7bcf"/><path class="qzg60ibhl"/><path class="u0w44ud_q"/><path class="yr5v_tbfr"/></g>`,
		"fallback": "fmicon:bag-timer-twotone",
	});
}

export default Component;
