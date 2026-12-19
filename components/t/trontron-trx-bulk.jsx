import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jguzaactp.css';
import '../../css/j/j0c6oxb_y.css';
import '../../css/u/u7d2vab-k.css';
import '../../css/k/k14_8ub6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jguzaactp"/><path class="j0c6oxb_y"/><path class="u7d2vab-k"/><path class="k14_8ub6i"/></g>`,
		"fallback": "fmicon:trontron-trx-bulk",
	});
}

export default Component;
