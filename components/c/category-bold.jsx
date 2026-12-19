import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dyrasubcb.css';
import '../../css/t/t1ecn768u.css';
import '../../css/e/e-8nz2y_v.css';
import '../../css/m/m8uxe1-oq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dyrasubcb"/><path class="t1ecn768u"/><path class="e-8nz2y_v"/><path class="m8uxe1-oq"/></g>`,
		"fallback": "fmicon:category-bold",
	});
}

export default Component;
