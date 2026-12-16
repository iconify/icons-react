import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c-re-dhdg.css';
import '../../css/a/aaumjuxvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c-re-dhdg wm-k"/><path class="aaumjuxvt wm-a"/></g>`,
		"fallback": "withicons:chili-solid",
	});
}

export default Component;
