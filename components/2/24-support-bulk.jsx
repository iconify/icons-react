import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d6y8hmb8k.css';
import '../../css/p/p5b_t4lru.css';
import '../../css/o/ogkk52a5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d6y8hmb8k"/><path class="p5b_t4lru"/><path class="ogkk52a5r"/></g>`,
		"fallback": "fmicon:24-support-bulk",
	});
}

export default Component;
