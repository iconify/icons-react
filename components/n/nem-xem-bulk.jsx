import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rxzovob5o.css';
import '../../css/j/j_1l6lnle.css';
import '../../css/q/q8azp9l6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rxzovob5o"/><path class="j_1l6lnle"/><path class="q8azp9l6i"/></g>`,
		"fallback": "fmicon:nem-xem-bulk",
	});
}

export default Component;
