import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zx-yj2b0j.css';
import '../../css/o/oxnito9xt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zx-yj2b0j"/><path class="oxnito9xt"/></g>`,
		"fallback": "fmicon:lovely-bulk",
	});
}

export default Component;
