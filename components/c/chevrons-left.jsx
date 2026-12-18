import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/ha0-68tak.css';
import '../../css/w/w2a8dr19d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ha0-68tak"/><path class="w2a8dr19d"/></g>`,
		"fallback": "kubai-line:chevrons-left",
	});
}

export default Component;
