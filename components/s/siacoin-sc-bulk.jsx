import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/agzvvz37u.css';
import '../../css/u/uygnymbty.css';
import '../../css/e/eg6_9zb4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="agzvvz37u"/><path class="uygnymbty"/><path class="eg6_9zb4h"/></g>`,
		"fallback": "fmicon:siacoin-sc-bulk",
	});
}

export default Component;
