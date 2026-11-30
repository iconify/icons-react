import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gspp0qbab.css';
import '../../css/z/z3hws67sz.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gspp0qbab"/><path class="z3hws67sz"/></g>`,
		"fallback": "kubai-duotone:settings",
	});
}

export default Component;
