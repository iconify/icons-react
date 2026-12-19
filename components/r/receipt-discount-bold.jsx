import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/requ6kw5f.css';
import '../../css/f/fsbekv6pi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="requ6kw5f"/><path class="fsbekv6pi"/></g>`,
		"fallback": "fmicon:receipt-discount-bold",
	});
}

export default Component;
