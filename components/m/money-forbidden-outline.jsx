import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p-mb02brc.css';
import '../../css/j/jp2yslb9y.css';
import '../../css/j/j95mdjblc.css';
import '../../css/i/idqtwkbek.css';
import '../../css/i/ithwzbrpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p-mb02brc"/><path class="jp2yslb9y"/><path class="j95mdjblc"/><path class="idqtwkbek"/><path class="ithwzbrpx"/></g>`,
		"fallback": "fmicon:money-forbidden-outline",
	});
}

export default Component;
