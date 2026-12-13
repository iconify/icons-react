import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yvvfmh6on.css';
import '../../css/y/y1klxyvlb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary yvvfmh6on"/><path class="primary y1klxyvlb"/></g>`,
		"fallback": "iconaut:mongodb-duotone",
	});
}

export default Component;
