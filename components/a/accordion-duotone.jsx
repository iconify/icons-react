import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zf90qbvkk.css';
import '../../css/y/yp0b0o_lw.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zf90qbvkk"/><path class="yp0b0o_lw"/></g>`,
		"fallback": "pullo:accordion-duotone",
	});
}

export default Component;
