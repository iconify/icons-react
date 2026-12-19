import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t86d_oa_c.css';
import '../../css/c/cwb74ub9x.css';
import '../../css/p/pa90epzad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t86d_oa_c"/><path class="cwb74ub9x"/><path class="pa90epzad"/></g>`,
		"fallback": "fmicon:slider-horizontal-outline",
	});
}

export default Component;
