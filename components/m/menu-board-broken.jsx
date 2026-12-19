import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/s0vhuhb7k.css';
import '../../css/e/ei_tq2hrx.css';
import '../../css/x/xpoue-t_b.css';
import '../../css/u/ufuxpl8_g.css';
import '../../css/y/yoq6u_rba.css';
import '../../css/x/xhif0ablr.css';
import '../../css/x/xv0yuhbiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="s0vhuhb7k"/><path class="ei_tq2hrx"/><path class="xpoue-t_b"/><path class="ufuxpl8_g"/><path class="yoq6u_rba"/><path class="xhif0ablr"/><path class="xv0yuhbiy"/></g>`,
		"fallback": "fmicon:menu-board-broken",
	});
}

export default Component;
