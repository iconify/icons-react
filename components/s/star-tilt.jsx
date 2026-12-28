import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t6gqsab7h.css';
import '../../css/q/qyfzig7ee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t6gqsab7h"/><path class="qyfzig7ee"/></g>`,
		"fallback": "kubai-line:star-tilt",
	});
}

export default Component;
