import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkdeksfep.css';
import '../../css/y/yxp-_ybkh.css';
import '../../css/t/tukge3bkd.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zkdeksfep"/><path class="yxp-_ybkh"/><path class="tukge3bkd"/></g>`,
		"fallback": "kubai-duotone:microwave",
	});
}

export default Component;
