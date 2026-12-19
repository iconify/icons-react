import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k50witevk.css';
import '../../css/q/q9_m3jb2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k50witevk"/><path class="q9_m3jb2i"/></g>`,
		"fallback": "fmicon:battery-empty-bold",
	});
}

export default Component;
