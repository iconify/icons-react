import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dmbz1xbfz.css';
import '../../css/v/v_pr-lbbf.css';
import '../../css/o/obpwq5b_z.css';
import '../../css/k/kbgr_pkiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dmbz1xbfz"/><path class="v_pr-lbbf"/><path class="obpwq5b_z"/><path class="kbgr_pkiz"/></g>`,
		"fallback": "fmicon:binance-usd-busd-bulk",
	});
}

export default Component;
