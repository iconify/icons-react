import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p6ru9_b2b.css';
import '../../css/p/pt6eikbjg.css';
import '../../css/y/ygr5rxbpz.css';
import '../../css/c/cgq4fbcmj.css';
import '../../css/e/e36ulic3h.css';
import '../../css/w/wuwo1ccrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p6ru9_b2b"/><path class="pt6eikbjg"/><path class="ygr5rxbpz"/><path class="cgq4fbcmj"/><path class="e36ulic3h"/><path class="wuwo1ccrq"/></g>`,
		"fallback": "fmicon:money-4-bulk",
	});
}

export default Component;
