import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/i/iycy6gbqg.css';
import '../../css/v/vcffejc0p.css';
import '../../css/k/kbb09wybt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="iycy6gbqg"/><path class="vcffejc0p"/><path class="kbb09wybt"/></g>`,
		"fallback": "fmicon:level-bulk",
	});
}

export default Component;
