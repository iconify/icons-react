import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vo9joebvh.css';
import '../../css/e/e-k-tnwgo.css';
import '../../css/t/tv1-mybhi.css';
import '../../css/e/eq0edyvjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vo9joebvh"/><path class="e-k-tnwgo"/><path class="tv1-mybhi"/><path class="eq0edyvjr"/></g>`,
		"fallback": "fmicon:receipt-disscount-outline",
	});
}

export default Component;
