import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/ku-6ubb7b.css';
import '../../css/r/rn5m1n-nq.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ku-6ubb7b"/><path class="rn5m1n-nq"/></g>`,
		"fallback": "pullo:map-pin-star-duotone",
	});
}

export default Component;
