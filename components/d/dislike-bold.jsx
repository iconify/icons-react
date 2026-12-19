import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vji2r9brb.css';
import '../../css/z/z2u-8kbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vji2r9brb"/><path class="z2u-8kbmj"/></g>`,
		"fallback": "fmicon:dislike-bold",
	});
}

export default Component;
