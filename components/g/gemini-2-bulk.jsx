import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d_ndofb-a.css';
import '../../css/w/wp5f-ub3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d_ndofb-a"/><path class="wp5f-ub3m"/></g>`,
		"fallback": "fmicon:gemini-2-bulk",
	});
}

export default Component;
