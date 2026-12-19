import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/e/exy8j5bme.css';
import '../../css/s/sg-x4pgho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e4huvq9ck"/><path class="exy8j5bme"/><path class="sg-x4pgho"/></g>`,
		"fallback": "fmicon:flash-slash-bulk",
	});
}

export default Component;
