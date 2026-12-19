import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ghn_kwwcv.css';
import '../../css/s/s__mjhbco.css';
import '../../css/j/j9mlgbcgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ghn_kwwcv"/><path class="s__mjhbco"/><path class="j9mlgbcgc"/></g>`,
		"fallback": "fmicon:ticket-2-bulk",
	});
}

export default Component;
