import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qv4t-c5he.css';
import '../../css/t/ty2t0acal.css';
import '../../css/l/lybhembuc.css';
import '../../css/l/lmem_cc-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qv4t-c5he"/><path class="ty2t0acal"/><path class="lybhembuc"/><path class="lmem_cc-z"/></g>`,
		"fallback": "fmicon:quote-down-outline",
	});
}

export default Component;
