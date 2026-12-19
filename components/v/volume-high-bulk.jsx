import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ijt2sfnip.css';
import '../../css/a/armlwsbhk.css';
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
		"content": `<g class="cuyn6tgcc"><path class="ijt2sfnip"/><path class="armlwsbhk"/><path class="uetgp1ezq"/><path class="c5y7y5btm"/></g>`,
		"fallback": "fmicon:volume-high-bulk",
	});
}

export default Component;
