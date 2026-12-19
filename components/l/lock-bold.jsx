import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mhgqvvb8t.css';
import '../../css/b/bn57f207r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mhgqvvb8t"/><path class="bn57f207r"/></g>`,
		"fallback": "fmicon:lock-bold",
	});
}

export default Component;
