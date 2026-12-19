import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xnw7m8b2i.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/m/ms8xvbb_i.css';
import '../../css/m/mft1k2bwc.css';
import '../../css/s/sv25lmbot.css';
import '../../css/j/j0rlzg7me.css';
import '../../css/p/p-suyybcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xnw7m8b2i"/><path class="dc5vknbtb"/></g><path class="ms8xvbb_i"/><path class="mft1k2bwc"/><path class="sv25lmbot"/><path class="j0rlzg7me"/><path class="p-suyybcp"/></g>`,
		"fallback": "fmicon:wallet-money-duotone",
	});
}

export default Component;
