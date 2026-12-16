import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i2nsdpbkq.css';
import '../../css/r/r14vd1akb.css';
import '../../css/k/kcje3abau.css';
import '../../css/x/xrwojdleb.css';
import '../../css/m/mjxr5sb_c.css';
import '../../css/x/xqr152boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="i2nsdpbkq wm-shadow"/><path class="r14vd1akb"/><path class="kcje3abau"/><path class="xrwojdleb"/><path class="mjxr5sb_c"/><path class="xqr152boj"/></g>`,
		"fallback": "withicons-retro:flower-2",
	});
}

export default Component;
