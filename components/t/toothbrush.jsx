import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a6pyox5ea.css';
import '../../css/r/rpr_q6bkb.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a6pyox5ea"/><path class="rpr_q6bkb"/></g>`,
		"fallback": "kubai-duotone:toothbrush",
	});
}

export default Component;
