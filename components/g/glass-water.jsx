import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fnxmractf.css';
import '../../css/m/mwnr7pbuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fnxmractf"/><path class="mwnr7pbuf"/></g>`,
		"fallback": "kubai-line:glass-water",
	});
}

export default Component;
