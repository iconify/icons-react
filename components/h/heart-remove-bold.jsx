import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bwrk4ickg.css';
import '../../css/k/koxkwxbsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bwrk4ickg"/><path class="koxkwxbsw"/></g>`,
		"fallback": "fmicon:heart-remove-bold",
	});
}

export default Component;
