import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/w/w9083acmc.css';
import '../../css/s/ss3vzeb9l.css';
import '../../css/x/x6i9t0b1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="w9083acmc"/><path class="ss3vzeb9l"/><path class="x6i9t0b1c"/></g>`,
		"fallback": "fmicon:zel-zel-bulk",
	});
}

export default Component;
