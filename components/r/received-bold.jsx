import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wmv33jnok.css';
import '../../css/x/xvo9jbb6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wmv33jnok"/><path class="xvo9jbb6o"/></g>`,
		"fallback": "fmicon:received-bold",
	});
}

export default Component;
