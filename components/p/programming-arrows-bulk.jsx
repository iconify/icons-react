import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/spf50lb9v.css';
import '../../css/t/tk6h4nisp.css';
import '../../css/j/j2a9kwwkd.css';
import '../../css/u/ub2fljlmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="spf50lb9v"/><path class="tk6h4nisp"/><path class="j2a9kwwkd"/><path class="ub2fljlmr"/></g>`,
		"fallback": "fmicon:programming-arrows-bulk",
	});
}

export default Component;
