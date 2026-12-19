import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p6ru9_b2b.css';
import '../../css/p/pt6eikbjg.css';
import '../../css/l/lrp0lacld.css';
import '../../css/j/j95mdjblc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p6ru9_b2b"/><path class="pt6eikbjg"/><path class="lrp0lacld"/><path class="j95mdjblc"/></g>`,
		"fallback": "fmicon:money-bulk",
	});
}

export default Component;
