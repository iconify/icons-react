import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iu28a4b5d.css';
import '../../css/v/v5r5_0bup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iu28a4b5d"/><path class="v5r5_0bup"/></g>`,
		"fallback": "fmicon:dislike-outline",
	});
}

export default Component;
