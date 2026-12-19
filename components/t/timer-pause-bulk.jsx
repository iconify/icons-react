import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/q/qyntkabje.css';
import '../../css/s/sh05ysb6m.css';
import '../../css/c/cbaggik2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hlu85ipeu"/><path class="qyntkabje"/><path class="sh05ysb6m"/><path class="cbaggik2b"/></g>`,
		"fallback": "fmicon:timer-pause-bulk",
	});
}

export default Component;
