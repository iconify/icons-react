import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u_4wir6rv.css';
import '../../css/q/q3f2rwbdr.css';
import '../../css/k/km3bgmtyn.css';
import '../../css/o/ou4y2ybpf.css';
import '../../css/m/mdre5rk7b.css';
import '../../css/k/kusor25ic.css';
import '../../css/c/cx7enlbil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="u_4wir6rv wm-shadow"/><path class="q3f2rwbdr"/><path class="km3bgmtyn"/><path class="ou4y2ybpf"/><path class="mdre5rk7b wm-s"/><path class="kusor25ic wm-s"/><path class="cx7enlbil"/></g>`,
		"fallback": "withicons-retro:cloud-lock",
	});
}

export default Component;
