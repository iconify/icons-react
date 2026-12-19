import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/p2q_zgnri.css';
import '../../css/u/u7rgemuxi.css';
import '../../css/b/bh1v72iad.css';
import '../../css/m/mt6ly-f4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="p2q_zgnri"/><path class="u7rgemuxi"/></g><path class="bh1v72iad"/><path class="mt6ly-f4s"/></g>`,
		"fallback": "fmicon:monero-xmr-duotone",
	});
}

export default Component;
