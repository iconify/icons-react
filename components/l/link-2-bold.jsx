import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e34otm9di.css';
import '../../css/r/rm09m_1hz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e34otm9di"/><path class="rm09m_1hz"/></g>`,
		"fallback": "fmicon:link-2-bold",
	});
}

export default Component;
