import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f7i3beb_b.css';
import '../../css/t/twy1nfb7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f7i3beb_b"/><path class="twy1nfb7j"/></g>`,
		"fallback": "fmicon:shield-tick-outline",
	});
}

export default Component;
