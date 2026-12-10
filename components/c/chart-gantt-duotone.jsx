import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/go0p_lbkn.css';
import '../../css/z/z1m_1cnbz.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="go0p_lbkn"/><path class="z1m_1cnbz"/></g>`,
		"fallback": "pullo:chart-gantt-duotone",
	});
}

export default Component;
