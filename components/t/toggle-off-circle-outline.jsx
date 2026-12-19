import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fwe47hksd.css';
import '../../css/n/nl3k1ikwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fwe47hksd"/><path class="nl3k1ikwe"/></g>`,
		"fallback": "fmicon:toggle-off-circle-outline",
	});
}

export default Component;
