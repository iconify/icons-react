import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/k/k6k1iqq5x.css';
import '../../css/s/sc-nbabar.css';
import '../../css/n/nnvt5hwvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path clip-rule="evenodd" class="k6k1iqq5x"/></g><path class="sc-nbabar"/><path class="nnvt5hwvn"/></g>`,
		"fallback": "fmicon:snapchat-duotone",
	});
}

export default Component;
