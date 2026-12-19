import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y9_xqgd5p.css';
import '../../css/b/bjktlbbdu.css';
import '../../css/a/a07m1xnxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y9_xqgd5p"/><path class="bjktlbbdu"/><path class="a07m1xnxp"/></g>`,
		"fallback": "fmicon:backward-item-bold",
	});
}

export default Component;
