import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h2tl7-b8r.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/y/ylp01-7yc.css';
import '../../css/n/n9-rfzbbk.css';
import '../../css/o/o5pxk5bvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h2tl7-b8r"/><path class="xlsmkfbjl"/><path class="ylp01-7yc"/><path class="n9-rfzbbk"/><path class="o5pxk5bvo"/></g>`,
		"fallback": "fmicon:receipt-edit-outline",
	});
}

export default Component;
