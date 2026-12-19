import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lll_skfvg.css';
import '../../css/r/r-gfj6b7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lll_skfvg secondary"/><path class="primary r-gfj6b7c"/></g>`,
		"fallback": "iconaut:circuit-fuse-duotone",
	});
}

export default Component;
