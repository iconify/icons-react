import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/r/rl2kpvb7l.css';
import '../../css/v/v1rhgbmnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="rl2kpvb7l"/><path class="v1rhgbmnr"/></g>`,
		"fallback": "fmicon:stacks-stx-bulk",
	});
}

export default Component;
