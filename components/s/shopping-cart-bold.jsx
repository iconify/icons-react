import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qsxsffbce.css';
import '../../css/u/uc8w4lm9c.css';
import '../../css/z/z5i9lpbgy.css';
import '../../css/m/mo0lh8vwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qsxsffbce"/><path class="uc8w4lm9c"/><path class="z5i9lpbgy"/><path class="mo0lh8vwu"/></g>`,
		"fallback": "fmicon:shopping-cart-bold",
	});
}

export default Component;
