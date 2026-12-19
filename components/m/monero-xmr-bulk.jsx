import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p2q_zgnri.css';
import '../../css/s/sr_bkd10r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p2q_zgnri"/><path class="sr_bkd10r"/></g>`,
		"fallback": "fmicon:monero-xmr-bulk",
	});
}

export default Component;
