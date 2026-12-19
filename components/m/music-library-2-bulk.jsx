import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/to8sxfbcx.css';
import '../../css/r/rcs2_lrxb.css';
import '../../css/v/vpdrn_b7q.css';
import '../../css/q/qhynhmbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="to8sxfbcx"/><path class="rcs2_lrxb"/><path class="vpdrn_b7q"/><path class="qhynhmbna"/></g>`,
		"fallback": "fmicon:music-library-2-bulk",
	});
}

export default Component;
