import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kdgjcxchc.css';
import '../../css/o/ovrg_7x6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kdgjcxchc"/><path class="ovrg_7x6u"/></g>`,
		"fallback": "fmicon:brush-3-bulk",
	});
}

export default Component;
