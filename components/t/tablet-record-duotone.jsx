import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p321mfbmy.css';
import '../../css/r/r20-xvbxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p321mfbmy secondary"/><path class="primary r20-xvbxx"/></g>`,
		"fallback": "iconaut:tablet-record-duotone",
	});
}

export default Component;
