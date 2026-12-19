import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iz4pkl-nn.css';
import '../../css/f/f9cijoe4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iz4pkl-nn"/><path class="f9cijoe4k"/></g>`,
		"fallback": "fmicon:messenger-bulk",
	});
}

export default Component;
