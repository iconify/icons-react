import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lop87pbtc.css';
import '../../css/k/km5c6270g.css';
import '../../css/l/lfuab06jh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lop87pbtc"/><path class="km5c6270g"/><path class="lfuab06jh"/></g>`,
		"fallback": "fmicon:map-2-bulk",
	});
}

export default Component;
