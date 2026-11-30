import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ysr9t89xt.css';
import '../../css/y/y-u3ehbeg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ysr9t89xt"/><path class="y-u3ehbeg"/></g>`,
		"fallback": "kubai-duotone:tree-pine",
	});
}

export default Component;
