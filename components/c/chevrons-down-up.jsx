import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/smc71fb7s.css';
import '../../css/f/fsd93ib2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="smc71fb7s"/><path class="fsd93ib2q"/></g>`,
		"fallback": "kubai-line:chevrons-down-up",
	});
}

export default Component;
