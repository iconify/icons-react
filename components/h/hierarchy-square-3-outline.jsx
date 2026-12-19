import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/ksiwd97cv.css';
import '../../css/r/rv_q2-zrg.css';
import '../../css/b/brjkybb4r.css';
import '../../css/o/oek55oyfz.css';
import '../../css/f/f_ow7jp9r.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ksiwd97cv"/><path class="rv_q2-zrg"/><path class="brjkybb4r"/><path class="oek55oyfz"/><path class="f_ow7jp9r"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:hierarchy-square-3-outline",
	});
}

export default Component;
