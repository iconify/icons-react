import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kqpn66bax.css';
import '../../css/b/bfxc-8b4e.css';
import '../../css/m/mlo7s6byp.css';
import '../../css/m/mvxzahujb.css';
import '../../css/e/e1-21wt_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kqpn66bax"/><path class="bfxc-8b4e"/><path class="mlo7s6byp"/><path class="mvxzahujb"/><path class="e1-21wt_n"/></g>`,
		"fallback": "kineticons:mouse-off-duotone",
	});
}

export default Component;
