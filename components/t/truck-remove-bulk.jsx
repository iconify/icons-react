import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u1ozo4bxv.css';
import '../../css/o/o1jbssbjx.css';
import '../../css/e/e-snfmbth.css';
import '../../css/p/pmnhtsb2p.css';
import '../../css/h/h3_4oabhl.css';
import '../../css/w/wdwre1jyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u1ozo4bxv"/><path class="o1jbssbjx"/><path class="e-snfmbth"/><path class="pmnhtsb2p"/><path class="h3_4oabhl"/><path class="wdwre1jyi"/></g>`,
		"fallback": "fmicon:truck-remove-bulk",
	});
}

export default Component;
