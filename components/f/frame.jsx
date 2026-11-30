import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hknw9kfcf.css';
import '../../css/i/iqgaiyb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hknw9kfcf"/><path class="iqgaiyb4g"/></g>`,
		"fallback": "kubai-line:frame",
	});
}

export default Component;
