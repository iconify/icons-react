import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tw_kwbcab.css';
import '../../css/r/rfal0jx0u.css';
import '../../css/u/u31p8n0cs.css';
import '../../css/a/ae2sjlhli.css';
import '../../css/m/ma_hk2b8j.css';
import '../../css/k/k2iomzkqi.css';
import '../../css/t/tf93e1bre.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tw_kwbcab"/><path class="rfal0jx0u"/><path class="u31p8n0cs"/><path class="ae2sjlhli"/><path class="ma_hk2b8j"/><path class="k2iomzkqi"/><path class="tf93e1bre"/></g>`,
		"fallback": "fmicon:truck-time-outline",
	});
}

export default Component;
