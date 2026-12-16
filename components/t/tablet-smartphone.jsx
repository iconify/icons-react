import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/q3x2b4bjj.css';
import '../../css/q/qy2a6lbhh.css';
import '../../css/k/kp9e7pb0z.css';
import '../../css/h/hrtlz8y9j.css';
import '../../css/y/yfftrob_o.css';
import '../../css/o/oqnxu0sky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="q3x2b4bjj wm-shadow"/><path class="qy2a6lbhh"/><path class="kp9e7pb0z"/><path class="hrtlz8y9j"/><path class="yfftrob_o"/><path class="oqnxu0sky"/></g>`,
		"fallback": "withicons-retro:tablet-smartphone",
	});
}

export default Component;
