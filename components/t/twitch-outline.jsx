import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ourv2ubwp.css';
import '../../css/r/r9707db0l.css';
import '../../css/k/khs7s_r1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ourv2ubwp"/><path class="r9707db0l"/><path class="khs7s_r1y"/></g>`,
		"fallback": "fmicon:twitch-outline",
	});
}

export default Component;
