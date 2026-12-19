import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uoxda64qe.css';
import '../../css/z/zxymiqw1x.css';
import '../../css/o/o1-anbv4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uoxda64qe"/><path class="zxymiqw1x"/><path class="o1-anbv4i"/></g>`,
		"fallback": "fmicon:battery-empty-2-outline",
	});
}

export default Component;
