import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/l/l0il4vbdd.css';
import '../../css/i/i5w1ujbrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path clip-rule="evenodd" class="l0il4vbdd"/><path clip-rule="evenodd" class="i5w1ujbrt"/></g>`,
		"fallback": "fmicon:zoom-bulk",
	});
}

export default Component;
