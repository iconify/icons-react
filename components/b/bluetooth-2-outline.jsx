import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m1vo5bb-o.css';
import '../../css/q/qodxaibrd.css';
import '../../css/v/vdnh9ko6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m1vo5bb-o"/><path class="qodxaibrd"/><path class="vdnh9ko6y"/></g>`,
		"fallback": "fmicon:bluetooth-2-outline",
	});
}

export default Component;
