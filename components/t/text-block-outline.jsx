import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/b/bwzi8jmgl.css';
import '../../css/r/rfc1f66ao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="bwzi8jmgl"/><path class="rfc1f66ao"/></g>`,
		"fallback": "fmicon:text-block-outline",
	});
}

export default Component;
