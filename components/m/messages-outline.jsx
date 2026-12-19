import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xw-q5_bma.css';
import '../../css/k/kpi3zdscr.css';
import '../../css/v/vpale2boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xw-q5_bma"/><path class="kpi3zdscr"/><path class="vpale2boj"/></g>`,
		"fallback": "fmicon:messages-outline",
	});
}

export default Component;
