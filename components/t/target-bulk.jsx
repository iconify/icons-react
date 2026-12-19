import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hc5-42ndy.css';
import '../../css/w/w97q4_tgk.css';
import '../../css/y/y_l2wyb_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hc5-42ndy"/><path class="w97q4_tgk"/><path class="y_l2wyb_w"/></g>`,
		"fallback": "fmicon:target-bulk",
	});
}

export default Component;
