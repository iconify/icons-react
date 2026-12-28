import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bkc-05b4y.css';
import '../../css/i/i5e-2-bds.css';
import '../../css/d/d972-5bwu.css';
import '../../css/q/qc32k5_1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bkc-05b4y"/><path class="i5e-2-bds"/><path class="d972-5bwu"/><path class="qc32k5_1q"/></g>`,
		"fallback": "kubai-line:layout-grid",
	});
}

export default Component;
