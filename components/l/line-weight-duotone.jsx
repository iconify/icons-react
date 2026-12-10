import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y8ri4sb-b.css';
import '../../css/u/u7hs2nt4g.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y8ri4sb-b"/><path class="u7hs2nt4g"/></g>`,
		"fallback": "pullo:line-weight-duotone",
	});
}

export default Component;
