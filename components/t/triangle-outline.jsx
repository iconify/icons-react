import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rlzrrpbza.css';
import '../../css/j/j1i_ccbsv.css';
import '../../css/e/e1o5opu2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rlzrrpbza"/><path class="j1i_ccbsv"/><path class="e1o5opu2q"/></g>`,
		"fallback": "fmicon:triangle-outline",
	});
}

export default Component;
