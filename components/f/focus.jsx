import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zi7wxccpg.css';
import '../../css/i/iphwh6h1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zi7wxccpg"/><path class="iphwh6h1s"/></g>`,
		"fallback": "kubai-line:focus",
	});
}

export default Component;
