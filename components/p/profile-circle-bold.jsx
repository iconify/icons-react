import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qtg_vkb-o.css';
import '../../css/r/rc68mxb0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qtg_vkb-o"/><path class="rc68mxb0m"/></g>`,
		"fallback": "fmicon:profile-circle-bold",
	});
}

export default Component;
