import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ubzxl0qge.css';
import '../../css/t/txlld6gkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ubzxl0qge"/><path class="txlld6gkn"/></g>`,
		"fallback": "kubai-line:message-circle-reply",
	});
}

export default Component;
