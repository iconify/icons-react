import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i7wqz9lsm.css';
import '../../css/s/smjqdq9dc.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i7wqz9lsm"/><path class="smjqdq9dc"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:timer-ai",
	});
}

export default Component;
