import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ae9yjihfn.css';
import '../../css/d/djky4cbkr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ae9yjihfn"/><path class="djky4cbkr"/></g>`,
		"fallback": "fmicon:mirror-bold",
	});
}

export default Component;
