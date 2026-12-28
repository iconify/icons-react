import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dzd9gdb5u.css';
import '../../css/i/i5e-2-bds.css';
import '../../css/q/qc32k5_1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dzd9gdb5u"/><path class="i5e-2-bds"/><path class="qc32k5_1q"/></g>`,
		"fallback": "kubai-line:layout-panel-left",
	});
}

export default Component;
