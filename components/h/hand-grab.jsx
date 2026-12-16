import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pifn6rbnh.css';
import '../../css/w/wh0bo2bro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pifn6rbnh"/><path class="wh0bo2bro"/></g>`,
		"fallback": "kubai-line:hand-grab",
	});
}

export default Component;
