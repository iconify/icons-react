import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d1u9or1yi.css';
import '../../css/k/ktqmnxz2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d1u9or1yi"/><path class="ktqmnxz2s"/></g>`,
		"fallback": "fmicon:line-arrow-up-outline",
	});
}

export default Component;
