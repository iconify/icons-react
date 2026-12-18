import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ap5aocq_i.css';
import '../../css/o/ohnrmte2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ap5aocq_i"/><path class="ohnrmte2u"/></g>`,
		"fallback": "kubai-line:package",
	});
}

export default Component;
