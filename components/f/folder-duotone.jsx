import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/woozvgxvp.css';
import '../../css/k/kq_3i6x2l.css';
import '../../css/r/rnpd2kbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="woozvgxvp"/><path class="kq_3i6x2l"/></g><path class="rnpd2kbvx"/></g>`,
		"fallback": "fmicon:folder-duotone",
	});
}

export default Component;
