import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fxqjmeday.css';
import '../../css/w/wnnyk3z6h.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="fxqjmeday"/><path transform="translate(-.664 -.664)scale(1.083)" class="wnnyk3z6h"/></g>`,
		"fallback": "kubai-duotone:screwdriver",
	});
}

export default Component;
