import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rjhlbo_bh.css';
import '../../css/w/w9a0p-5xk.css';
import '../../css/k/kmoul-lhj.css';
import '../../css/n/na-g652hi.css';
import '../../css/q/qp5lrcbww.css';
import '../../css/n/noay-_-ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rjhlbo_bh wm-k"/><path class="w9a0p-5xk wm-k"/><path class="kmoul-lhj wm-k"/><path class="na-g652hi wm-k"/><path class="qp5lrcbww wm-shine"/><path class="noay-_-ha wm-a"/></g>`,
		"fallback": "withicons-anime:elephant",
	});
}

export default Component;
