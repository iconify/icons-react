import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/t/trn6cubek.css';
import '../../css/t/t1fyw0nvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="trn6cubek"/><path class="t1fyw0nvd"/></g>`,
		"fallback": "fmicon:quote-down-circle-bulk",
	});
}

export default Component;
