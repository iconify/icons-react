import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u7u3kdoco.css';
import '../../css/u/uetgp1ezq.css';
import '../../css/c/c5y7y5btm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u7u3kdoco"/><path class="uetgp1ezq"/><path class="c5y7y5btm"/></g>`,
		"fallback": "fmicon:volume-cross-bulk",
	});
}

export default Component;
