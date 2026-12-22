import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fcm6_r9pw.css';
import '../../css/d/dq24pac2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fcm6_r9pw"/><path class="dq24pac2n"/></g>`,
		"fallback": "kubai-line:chevrons-up",
	});
}

export default Component;
