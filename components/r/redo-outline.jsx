import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s_te2fbty.css';
import '../../css/x/xts_4bbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s_te2fbty"/><path class="xts_4bbgv"/></g>`,
		"fallback": "fmicon:redo-outline",
	});
}

export default Component;
