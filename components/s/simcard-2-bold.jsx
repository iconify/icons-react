import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j-w8v-bfx.css';
import '../../css/k/k28ngfn4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j-w8v-bfx"/><path class="k28ngfn4s"/></g>`,
		"fallback": "fmicon:simcard-2-bold",
	});
}

export default Component;
