import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zyy9739pz.css';
import '../../css/t/t_--jr3gv.css';
import '../../css/m/man1jwbdq.css';
import '../../css/o/opd0mjbzy.css';
import '../../css/v/vw18wbb_z.css';
import '../../css/u/ub76d0bzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow zyy9739pz"/><path class="t_--jr3gv"/><path class="man1jwbdq"/><path class="opd0mjbzy"/><path class="vw18wbb_z"/><path class="ub76d0bzv"/></g>`,
		"fallback": "withicons-retro:messages-square",
	});
}

export default Component;
