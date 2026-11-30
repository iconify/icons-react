import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n2ndx3j5f.css';
import '../../css/j/jcd23ybgg.css';
import '../../css/l/le_m-7b1y.css';
import '../../css/h/h-rhgcb0e.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n2ndx3j5f"/><path class="jcd23ybgg"/><path class="le_m-7b1y"/><path class="h-rhgcb0e"/></g>`,
		"fallback": "kubai-duotone:traffic-light",
	});
}

export default Component;
