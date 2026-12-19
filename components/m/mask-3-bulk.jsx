import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h9jz1vsjm.css';
import '../../css/l/l-fj6k0dp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h9jz1vsjm"/><path class="l-fj6k0dp"/></g>`,
		"fallback": "fmicon:mask-3-bulk",
	});
}

export default Component;
