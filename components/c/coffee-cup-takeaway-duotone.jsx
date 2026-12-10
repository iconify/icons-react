import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mla400bnx.css';
import '../../css/r/r8mkxcczx.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mla400bnx"/><path class="r8mkxcczx"/></g>`,
		"fallback": "pullo:coffee-cup-takeaway-duotone",
	});
}

export default Component;
