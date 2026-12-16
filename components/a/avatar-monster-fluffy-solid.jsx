import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gatt88bqb.css';
import '../../css/q/qlrm66b_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gatt88bqb wm-k"/><path class="qlrm66b_b wm-a"/></g>`,
		"fallback": "withicons:avatar-monster-fluffy-solid",
	});
}

export default Component;
