import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j-ovddc3o.css';
import '../../css/b/bxnlxrsip.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/v/vfatv1q-e.css';
import '../../css/i/ieo6kn84w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j-ovddc3o"/><path class="bxnlxrsip"/><path class="sxs-rfblv"/><path class="vfatv1q-e"/><path class="ieo6kn84w"/></g>`,
		"fallback": "kineticons:headphone-off",
	});
}

export default Component;
