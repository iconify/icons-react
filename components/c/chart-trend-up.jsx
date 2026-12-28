import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qe97cg-lx.css';
import '../../css/j/jfs9jf_om.css';
import '../../css/h/h_p2r8tcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qe97cg-lx"/><path class="jfs9jf_om"/><path class="h_p2r8tcb"/></g>`,
		"fallback": "tabler:chart-trend-up",
	});
}

export default Component;
