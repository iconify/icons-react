import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d84arobgu.css';
import '../../css/k/k82e0djgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d84arobgu"/><path class="k82e0djgd"/></g>`,
		"fallback": "fmicon:js-outline",
	});
}

export default Component;
