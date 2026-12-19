import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uk8jc7bcf.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/uwseyd1gv.css';
import '../../css/m/mtkukzbnz.css';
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
		"content": `<g class="j7fmnlb4r"><path class="uk8jc7bcf"/><g class="n52mgrb1s"><path class="uwseyd1gv"/><path class="mtkukzbnz"/></g><path class="u0w44ud_q"/><path class="yr5v_tbfr"/></g>`,
		"fallback": "fmicon:bag-cross-2-twotone",
	});
}

export default Component;
