import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c3awivb0e.css';
import '../../css/f/fv6n9xrqw.css';
import '../../css/k/k6vkg5dsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c3awivb0e"/><path class="fv6n9xrqw"/><path class="k6vkg5dsh"/></g>`,
		"fallback": "fmicon:like-tag-outline",
	});
}

export default Component;
