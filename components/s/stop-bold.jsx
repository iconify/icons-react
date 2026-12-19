import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lxm32yu4h.css';
import '../../css/h/h873hjjcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lxm32yu4h"/><path class="h873hjjcf"/></g>`,
		"fallback": "fmicon:stop-bold",
	});
}

export default Component;
