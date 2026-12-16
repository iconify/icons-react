import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e03ibdc0x.css';
import '../../css/o/ojllxtf7f.css';
import '../../css/u/uhx3ch0ii.css';
import '../../css/z/zhtlx1byg.css';
import '../../css/e/eo-tusz_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="e03ibdc0x wm-shadow"/><path class="ojllxtf7f wm-shadow"/><path class="uhx3ch0ii"/><path class="zhtlx1byg"/><path class="eo-tusz_x"/></g>`,
		"fallback": "withicons-brutal:diya",
	});
}

export default Component;
