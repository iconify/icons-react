import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xy-0ffpsf.css';
import '../../css/e/e-p2-d6vn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xy-0ffpsf"/><path class="e-p2-d6vn"/></g>`,
		"fallback": "fmicon:receipt-edit-bulk",
	});
}

export default Component;
