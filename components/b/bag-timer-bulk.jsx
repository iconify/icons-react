import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c4p-t_b3m.css';
import '../../css/r/r3_gzsbgd.css';
import '../../css/v/v2lmabcbb.css';
import '../../css/i/ilg29vxjz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c4p-t_b3m"/><path class="r3_gzsbgd"/><path class="v2lmabcbb"/><path class="ilg29vxjz"/></g>`,
		"fallback": "fmicon:bag-timer-bulk",
	});
}

export default Component;
