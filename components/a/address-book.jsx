import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fojojjb2w.css';
import '../../css/j/jx-a3c1hc.css';
import '../../css/x/xekm7f5ic.css';
import '../../css/p/p9j4_qb_w.css';
import '../../css/l/lv448ebbj.css';
import '../../css/o/othg01bdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="fojojjb2w"><path class="jx-a3c1hc wm-shadow"/><path class="wm-shadow xekm7f5ic"/><path class="p9j4_qb_w wm-k"/><path class="lv448ebbj wm-k"/><path class="othg01bdp wm-a"/></g>`,
		"fallback": "withicons-brutal:address-book",
	});
}

export default Component;
