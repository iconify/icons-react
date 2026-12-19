import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dmv0iab5b.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/y/ylp01-7yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dmv0iab5b"/><path class="xlsmkfbjl"/><path class="ylp01-7yc"/></g>`,
		"fallback": "fmicon:receipt-bulk",
	});
}

export default Component;
