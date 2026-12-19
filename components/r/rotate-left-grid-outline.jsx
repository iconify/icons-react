import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yg6qhub2s.css';
import '../../css/v/vt8x15_7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yg6qhub2s"/><path class="vt8x15_7j"/></g>`,
		"fallback": "fmicon:rotate-left-grid-outline",
	});
}

export default Component;
