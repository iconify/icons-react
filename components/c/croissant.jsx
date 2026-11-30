import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qrx8ibryl.css';
import '../../css/q/q8dw3zb1u.css';
import '../../css/h/ha4bf_bug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qrx8ibryl"/><path class="q8dw3zb1u"/><path class="ha4bf_bug"/></g>`,
		"fallback": "kubai-line:croissant",
	});
}

export default Component;
