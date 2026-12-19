import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cmhmqpbnw.css';
import '../../css/z/zagq2os9f.css';
import '../../css/r/rbb-8x5_c.css';
import '../../css/y/yr0wzjbck.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cmhmqpbnw"/><path class="zagq2os9f"/><path class="rbb-8x5_c"/><path class="yr0wzjbck"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:task-square-outline",
	});
}

export default Component;
