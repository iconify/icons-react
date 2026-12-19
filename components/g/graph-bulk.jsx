import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a15s88cuo.css';
import '../../css/c/c8m_7rjya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a15s88cuo"/><path class="c8m_7rjya"/></g>`,
		"fallback": "fmicon:graph-bulk",
	});
}

export default Component;
