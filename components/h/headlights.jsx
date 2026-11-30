import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/brcsdwn7l.css';
import '../../css/d/deq1fjb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="brcsdwn7l"/><path class="deq1fjb8y"/></g>`,
		"fallback": "kubai-line:headlights",
	});
}

export default Component;
