import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/u/u-6n093ms.css';
import '../../css/l/l-bhggb5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="u-6n093ms"/><path class="l-bhggb5o"/></g>`,
		"fallback": "fmicon:arrange-circle-bulk",
	});
}

export default Component;
