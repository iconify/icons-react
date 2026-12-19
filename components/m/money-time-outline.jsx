import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jp2yslb9y.css';
import '../../css/j/j95mdjblc.css';
import '../../css/r/rh5yzq18t.css';
import '../../css/u/u3t0n0bom.css';
import '../../css/p/p-mb02brc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jp2yslb9y"/><path class="j95mdjblc"/><path class="rh5yzq18t"/><path class="u3t0n0bom"/><path class="p-mb02brc"/></g>`,
		"fallback": "fmicon:money-time-outline",
	});
}

export default Component;
