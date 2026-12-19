import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fsbekv6pi.css';
import '../../css/e/ewg1cgbvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fsbekv6pi"/><path class="ewg1cgbvc"/></g>`,
		"fallback": "fmicon:receipt-add-bold",
	});
}

export default Component;
