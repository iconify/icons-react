import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n0_1ntoxx.css';
import '../../css/h/h_jg1kbsq.css';
import '../../css/q/qt7lx3nlg.css';
import '../../css/q/q-l93-bwv.css';
import '../../css/r/rjicm1_kh.css';
import '../../css/f/fd151tbvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n0_1ntoxx"/><path class="h_jg1kbsq"/><path class="qt7lx3nlg"/><path class="q-l93-bwv"/><path class="rjicm1_kh"/><path class="fd151tbvy"/></g>`,
		"fallback": "fmicon:card-slash-bold",
	});
}

export default Component;
