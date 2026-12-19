import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e_qqnnbbu.css';
import '../../css/b/byxl17b0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e_qqnnbbu"/><path class="byxl17b0q"/></g>`,
		"fallback": "fmicon:bag-happy-bulk",
	});
}

export default Component;
