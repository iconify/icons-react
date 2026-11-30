import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vzib0mbpa.css';
import '../../css/h/hz2znt_sr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vzib0mbpa"/><path class="hz2znt_sr"/></g>`,
		"fallback": "kubai-line:message-square-heart",
	});
}

export default Component;
