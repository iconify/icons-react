import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d675g0bxe.css';
import '../../css/x/xtnt6t0zh.css';
import '../../css/x/xkqulkbud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d675g0bxe"/><path class="xtnt6t0zh"/><path class="xkqulkbud"/></g>`,
		"fallback": "fmicon:3square-bulk",
	});
}

export default Component;
