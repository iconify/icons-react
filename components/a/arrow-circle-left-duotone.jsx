import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/l/l-4b_qbau.css';
import '../../css/b/bh1v72iad.css';
import '../../css/q/qlibdub5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="l-4b_qbau"/></g><path class="bh1v72iad"/><path class="qlibdub5c"/></g>`,
		"fallback": "fmicon:arrow-circle-left-duotone",
	});
}

export default Component;
