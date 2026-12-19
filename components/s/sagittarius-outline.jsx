import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r5ipocc2c.css';
import '../../css/y/yxtvh-xxr.css';
import '../../css/f/f30ojnbdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r5ipocc2c"/><path class="yxtvh-xxr"/><path class="f30ojnbdp"/></g>`,
		"fallback": "fmicon:sagittarius-outline",
	});
}

export default Component;
