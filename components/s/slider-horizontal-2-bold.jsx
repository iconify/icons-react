import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t79bdvuhb.css';
import '../../css/e/egqaq7b_b.css';
import '../../css/m/m0-4g3brk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t79bdvuhb"/><path class="egqaq7b_b"/><path class="m0-4g3brk"/></g>`,
		"fallback": "fmicon:slider-horizontal-2-bold",
	});
}

export default Component;
