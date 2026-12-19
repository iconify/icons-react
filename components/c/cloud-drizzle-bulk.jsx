import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kn4guwbgl.css';
import '../../css/d/d6id4mbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kn4guwbgl"/><path class="d6id4mbis"/></g>`,
		"fallback": "fmicon:cloud-drizzle-bulk",
	});
}

export default Component;
