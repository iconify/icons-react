import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b_hv3125x.css';
import '../../css/b/bklb-ccvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b_hv3125x secondary"/><path class="bklb-ccvz primary"/></g>`,
		"fallback": "iconaut:laptop-off-duotone",
	});
}

export default Component;
