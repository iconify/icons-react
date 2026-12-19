import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ub2fljlmr.css';
import '../../css/q/qhgiq31ly.css';
import '../../css/b/bbyto-bgd.css';
import '../../css/r/rkai8tb4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ub2fljlmr"/><path class="qhgiq31ly"/><path class="bbyto-bgd"/><path class="rkai8tb4k"/></g>`,
		"fallback": "fmicon:hierarchy-3-bulk",
	});
}

export default Component;
