import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e8bh28blh.css';
import '../../css/p/piuf-pgpr.css';
import '../../css/o/od_c4bcce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e8bh28blh"/><path class="piuf-pgpr"/><path class="od_c4bcce"/></g>`,
		"fallback": "fmicon:printer-bold",
	});
}

export default Component;
