import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hn1ccl1xf.css';
import '../../css/b/brbl5dzwz.css';
import '../../css/a/a0kjtdb0h.css';
import '../../css/p/p7rlv97vz.css';
import '../../css/n/nejy2dbuv.css';
import '../../css/b/bgrw2hbss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hn1ccl1xf"/><path class="brbl5dzwz"/><path class="a0kjtdb0h"/><path class="p7rlv97vz"/><path class="nejy2dbuv"/><path class="bgrw2hbss"/></g>`,
		"fallback": "fmicon:buildings-2-bulk",
	});
}

export default Component;
