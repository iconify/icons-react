import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sil_sccxq.css';
import '../../css/y/yidd6ybob.css';
import '../../css/a/ap2ilbblh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sil_sccxq"/><path class="yidd6ybob"/><path class="ap2ilbblh"/></g>`,
		"fallback": "fmicon:avalanche-avax-bulk",
	});
}

export default Component;
