import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j0cy_qbgi.css';
import '../../css/c/c_7b3xbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j0cy_qbgi wm-k"/><path class="c_7b3xbjk wm-a"/></g>`,
		"fallback": "withicons:holly-solid",
	});
}

export default Component;
