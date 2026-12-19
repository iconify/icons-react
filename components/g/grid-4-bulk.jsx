import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pl93qseeb.css';
import '../../css/c/chm_0_mrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pl93qseeb"/><path class="chm_0_mrt"/></g>`,
		"fallback": "fmicon:grid-4-bulk",
	});
}

export default Component;
