import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/azrtne15y.css';
import '../../css/n/n2nvx1nva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="azrtne15y"/><path class="n2nvx1nva"/></g>`,
		"fallback": "fmicon:search-zoom-in-2-bold",
	});
}

export default Component;
