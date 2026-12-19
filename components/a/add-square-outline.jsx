import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y4rkxjiry.css';
import '../../css/a/aaxlngbid.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y4rkxjiry"/><path class="aaxlngbid"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:add-square-outline",
	});
}

export default Component;
