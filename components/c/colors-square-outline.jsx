import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k_hc6obft.css';
import '../../css/t/t9-k0rbqr.css';
import '../../css/c/cdq3t1gdb.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k_hc6obft"/><path class="t9-k0rbqr"/><path class="cdq3t1gdb"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:colors-square-outline",
	});
}

export default Component;
