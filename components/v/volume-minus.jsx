import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t026_dbgm.css';
import '../../css/h/h9zp6cbji.css';
import '../../css/e/epqjfdcbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t026_dbgm"/><path class="h9zp6cbji"/><path class="epqjfdcbv"/></g>`,
		"fallback": "kubai-line:volume-minus",
	});
}

export default Component;
