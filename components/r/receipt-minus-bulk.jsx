import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u1j1robpz.css';
import '../../css/l/lfgv5wp5z.css';
import '../../css/z/zjc1hef7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u1j1robpz"/><path class="lfgv5wp5z"/><path class="zjc1hef7l"/></g>`,
		"fallback": "fmicon:receipt-minus-bulk",
	});
}

export default Component;
