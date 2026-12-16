import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/c1-1s0e_q.css';
import '../../css/t/tl6p44bxu.css';
import '../../css/j/jycbwocfr.css';
import '../../css/v/v7h21db3z.css';
import '../../css/s/sl4_85s6k.css';
import '../../css/u/u03adetqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="c1-1s0e_q wm-shadow"/><path class="tl6p44bxu"/><path class="jycbwocfr"/><path class="v7h21db3z"/><path class="sl4_85s6k"/><path class="u03adetqt"/></g>`,
		"fallback": "withicons-retro:chart-histogram",
	});
}

export default Component;
