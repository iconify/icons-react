import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u7wlp5b1q.css';
import '../../css/i/iacbbgb9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary u7wlp5b1q"/><path class="iacbbgb9w primary"/></g>`,
		"fallback": "iconaut:circuit-wire-crossing-duotone",
	});
}

export default Component;
