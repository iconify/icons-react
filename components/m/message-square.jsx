import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/op0-6xapx.css';
import '../../css/m/m5mh_whzv.css';
import '../../css/g/g01vwbcta.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="op0-6xapx"/><path class="m5mh_whzv"/><path class="g01vwbcta"/></g>`,
		"fallback": "kubai-duotone:message-square",
	});
}

export default Component;
