import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u9-szg8xe.css';
import '../../css/s/s-41x2d_g.css';
import '../../css/m/m_v41abnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u9-szg8xe"/><path class="s-41x2d_g"/><path class="m_v41abnt"/></g>`,
		"fallback": "fmicon:security-card-bulk",
	});
}

export default Component;
